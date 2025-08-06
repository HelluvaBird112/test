// ./app/page.tsx (hoặc file tương ứng)
"use client";
import { useState } from "react";
// --- SỬA LỖI 1: Import Image từ next/image ---
import Image from "next/image";
import styles from "./_invite_page.module.scss";
import ArrowLeftIcon from "./icons/ArrowLeftIcon";
import CheckIcon from "./icons/CheckIcon";
import CopyIcon from "./icons/CopyIcon";
import EnterIcon from "./icons/EnterIcon";
import EyeIcon from "./icons/EyeIcon";
import SendIcon from "./icons/SendIcon";

const InvitePageMobile = () => {
  const [inviteCode] = useState("FMAA213");
  const [friendCode, setFriendCode] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(inviteCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const milestones = [
    { count: "+200", multiplier: "x5", active: true },
    { count: "+500", multiplier: "x10", active: true },
    { count: "+1000", multiplier: "x20", active: false },
    { count: "+Vip 1M", multiplier: "x30", active: false },
  ];

  const episodeRewards = [
    { episodes: "5 ep", multiplier: "x1", active: true },
    { episodes: "5 ep", multiplier: "x5", active: false },
    { episodes: "5 ep", multiplier: "x10", active: false },
    { episodes: "5 ep", multiplier: "x20", active: false },
    { episodes: "5 ep", multiplier: "x30", active: false },
  ];

  const activeMilestones = milestones.filter((m) => m.active).length;
  const progressPercentage =
    activeMilestones > 1
      ? ((activeMilestones - 1) / (milestones.length - 1)) * 100
      : 0;
  const activeEpisodeRewardsPercent =
    episodeRewards.filter((m) => m.active).length === 1
      ? 100 / (episodeRewards.length * 2)
      : episodeRewards.filter((m) => m.active).length > 1
      ? ((episodeRewards.filter((m) => m.active).length - 1) /
          (episodeRewards.length - 1)) *
        100
      : 0;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.backButton}>
          <ArrowLeftIcon />
        </div>
        <div className={styles.rulesButton}>Rule | History</div>
      </header>

      <main className={styles.mainContent}>
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <h1>
              Invite friends
              <br />
              and earn up to
              <br />
              <span>500 coin</span>
              <br />
              per day!
            </h1>
            <div className={styles.inviteCard}>
              <div className={styles.inviteCode}>
                <p className={styles.inviteCode__label}>Code invite</p>
                <p className={styles.inviteCode__code}>{inviteCode}</p>
              </div>
              <div className={styles.inviteActions}>
                <div className={styles.iconButton} onClick={handleCopy}>
                  {copied ? <CheckIcon /> : <CopyIcon />}
                </div>
                <div
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        url: "https://mytelwap.ringme.vn?code=12348fa",
                        title: "Ringme",
                        text: "=====Mời bạn vào app với link ====",
                      });
                    } else {
                      navigator.clipboard.writeText(
                        "https://mytelwap.ringme.vn/"
                      );
                      alert("Link copied! You can now share it manually.");
                    }
                  }}
                  className={styles.iconButton}
                >
                  <SendIcon />
                </div>
              </div>
            </div>
          </div>
          <div className={styles.heroImage}>
            {/* --- SỬA LỖI 1: Thay <img> bằng <Image> --- */}
            <Image
              src="/images/invite/friend.png"
              alt="Character illustration"
              width={150} // Thay bằng chiều rộng thực của ảnh
              height={250} // Thay bằng chiều cao thực của ảnh
              style={{
                width: "100%",
                height: "auto",
                objectFit: "contain",
                transform: "scale(1.3)",
              }}
            />
          </div>
        </section>

        <div className={styles.friendCodeInput}>
          <input
            placeholder="Enter your friends code"
            value={friendCode}
            onChange={(e) => setFriendCode(e.target.value)}
          />
          <div className={styles.friendCodeInput__button}>
            <EnterIcon />
          </div>
        </div>

        <section className={styles.rewardsSection}>
          <div className={styles.infoBox}>
            {/* --- SỬA LỖI 2: Sửa ' thành &apos; --- */}
            For each friend you invite who opens the AnimeTV app, you&apos;ll
            earn 50 coins
          </div>

          <div className={styles.milestoneCard}>
            <p className={styles.milestoneCard__title}>
              Invite friends to reach a milestone and get a gift
            </p>
            <div className={styles.milestoneTracker}>
              <div className={styles.milestoneList}>
                {milestones.map((milestone, index) => (
                  <div key={index} className={styles.milestoneItem}>
                    <div className={styles.milestoneItem__top}>
                      <div
                        className={`${styles.milestoneItem__icon} ${
                          milestone.active ? styles.active : ""
                        }`}
                      >
                        <CheckIcon width={16} height={16} />
                      </div>
                      <p
                        className={`${styles.milestoneItem__text} ${
                          milestone.active ? styles.active : ""
                        }`}
                      >
                        {milestone.count}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <div className={styles.milestoneList}>
                {milestones.map((milestone, index) => (
                  <div key={index} className={styles.milestoneItem}>
                    <p
                      className={`${styles.milestoneItem__text} ${
                        milestone.active ? styles.active : ""
                      }`}
                    >
                      {milestone.multiplier}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <p className={styles.milestoneCard__link}>
              List of friends I&apos;ve invited &gt;
            </p>
          </div>

          <div className={styles.episodeCard}>
            <h3 className={styles.episodeCard__title}>
              Get rewards when friends watch movies
            </h3>
            <div className={styles.episodeTracker}>
              <div className={styles.episodeList}>
                {episodeRewards.map((reward, index) => (
                  <div key={index} className={styles.episodeItem}>
                    <div
                      className={`${styles.episodeItem__icon} ${
                        reward.active ? styles.active : ""
                      }`}
                    >
                      {reward.active ? <CheckIcon /> : <EyeIcon />}
                    </div>
                    <p className={styles.episodeItem__episodes}>
                      {reward.episodes}
                    </p>
                  </div>
                ))}
              </div>
              <div className={styles.progressBarEps}>
                <div
                  className={styles.progressFillEps}
                  style={{ width: `${activeEpisodeRewardsPercent}%` }}
                />
              </div>
              <div className={styles.episodeList}>
                {episodeRewards.map((reward, index) => (
                  <div key={index} className={styles.episodeItem}>
                    <p
                      className={`${styles.episodeItem__multiplier} ${
                        reward.active ? styles.active : ""
                      }`}
                    >
                      {reward.multiplier}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.episodeNotes}>
              <p>
                Note: Earn coins for referring friends! Each friend must{" "}
                <span className={styles.highlight}>
                  watch at least 5 episodes.
                </span>
              </p>
              <div className={styles.rewardsGrid}>
                <div className={styles.rewardDetail}>
                  <EyeIcon /> <span>1 friend: 20 coins</span>
                </div>
                <div className={styles.rewardDetail}>
                  <EyeIcon /> <span>5 friends: 50 coins</span>
                </div>
                <div className={styles.rewardDetail}>
                  <EyeIcon /> <span>10 friends: 100 coins</span>
                </div>
                <div className={styles.rewardDetail}>
                  <EyeIcon /> <span>20 friends: 200 coins</span>
                </div>
                <div className={styles.rewardDetail}>
                  <EyeIcon /> <span>30 friends: 500 coins</span>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.primaryButton}>Invite & Earn Coins</div>
        </section>

        <section className={styles.instructions}>
          <p className={styles.instructions__title}>
            {/* --- SỬA LỖI 2: Sửa ' thành &apos; --- */}
            Based on the image you provided, here&apos;s how to earn coins:
          </p>
          <div className={styles.instructionSteps}>
            <div className={styles.step}>
              <div className={styles.step__description}>
                <p className={styles.step__title}>Step 01</p>
                <p>Send your invite code to friends.</p>
              </div>
            </div>
            <div className={styles.step}>
              <div className={styles.step__description}>
                <p className={styles.step__title}>Step 02</p>
                <p>Your friend opens the Anime TV app using the code.</p>
              </div>
            </div>
            <div className={styles.step}>
              <div className={styles.step__description}>
                <p className={styles.step__title}>Step 03</p>
                <p>Return to this page to claim your reward.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default InvitePageMobile;
