import Team from "../Components/Team";
import User from "../Components/User";
import Game from "../Game/Game";
import { store } from "../store";
import { IParseDanmuData } from "./type";

export default class Danmu {
  static Apply(danmu: IParseDanmuData) {
    if (Game.Core.isGameOver) return;
    const user = Team.GetUserById(danmu.id);
    if (user) {
      // Each handler returns true if it handled the command (short-circuit)
      if (Danmu.ApplyTp(danmu, user)) return;
      if (Danmu.ApplyObedience(danmu, user)) return;
      if (Danmu.ApplyDraw(danmu, user)) return;
      if (danmu.faceId || danmu.text.length >= 2) {
        Danmu.ApplyPowerUp(danmu, user);
      }
    } else {
      const team = Game.Core.teams.find((team) =>
        team.hasJoinKeyword(danmu.text)
      );
      if (team) {
        team.makeUser(danmu.id, danmu.name, danmu.face);
      }
    }
  }

  /** Handle "投靠" command — switch team */
  static ApplyObedience(danmu: IParseDanmuData, user: User): boolean {
    if (!danmu.text.startsWith("投靠")) {
      return false;
    }

    let [, teamKeyword] = danmu.text.split(" ");
    const team = Game.Core.teams.find((team) =>
      team.hasJoinKeyword(teamKeyword)
    );
    if (team) {
      user.obedience(team);
      return true; // handled
    }
    return false;
  }

  /** Handle "tp" or "b" — teleport home */
  static ApplyTp(danmu: IParseDanmuData, user: User): boolean {
    const text = danmu.text.toLocaleLowerCase();
    if (text === "tp" || text === "b") {
      user.tp();
      return true; // handled
    }
    return false;
  }

  /** Random power-up (speed / army boost) for chat activity */
  static ApplyPowerUp(danmu: IParseDanmuData, user: User) {
    let rand = Phaser.Math.Between(0, 100);
    const { fansCard, liveId } = store.getState().config;
    if (fansCard.enable && danmu.card) {
      if (fansCard.level < danmu.card.level && danmu.card.liveId === liveId) {
        rand = Phaser.Math.Between(
          0,
          Math.floor(Math.max(50, 100 - fansCard.level / 2 ** 2))
        );
      }
    }
    if (rand <= 8) {
      user?.player.makeChild(1);
      Game.Core?.toast?.showMessage(`${user.name} 获取了兵力+1`);
    } else if (rand <= 18) {
      user?.player.speedUp(0.2);
      Game.Core?.toast?.showMessage(`${user.name} 获取了速度小幅提升`);
    } else {
      user?.player.speedUp(0.1);
      Game.Core?.toast?.showMessage(`${user.name} 获取了速度微微提升了`);
    }
  }

  /** Handle "发兵" — spend all points to draw cards */
  static ApplyDraw(danmu: IParseDanmuData, user: User): boolean {
    if (danmu.text === "发兵") {
      while (Game.Core.cardController?.draw(user)) { /* empty */ }
      return true; // handled
    }
    return false;
  }
}
