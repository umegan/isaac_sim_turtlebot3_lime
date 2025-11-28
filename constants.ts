import { DocSection } from './types';

export const REPO_URL = "https://github.com/momoiorg-repository/Turtlebot3_Lime_IsaacSim_Humble";

export const DOC_SECTIONS: DocSection[] = [
  {
    id: 'intro',
    titleEn: '1. Introduction',
    titleJp: '1. はじめに',
    contentEn: `
# 1. Introduction

## 1.1 Documentation Overview
This documentation serves as a practical guide for simulating the **TurtleBot3 Lime** using **NVIDIA Isaac Sim** and **ROS2 Humble**. It closely follows the standard [Isaac Sim ROS2 Tutorials](https://docs.omniverse.nvidia.com/isaacsim/latest/ros2_tutorials/index.html) but adapts them specifically for the Lime configuration.

![Isaac Sim Simulation Viewport](https://developer.nvidia.com/sites/default/files/akamai/isaac-sim/images/isaac-sim-nav2-header.jpg)

## 1.2 Background and Purpose
As robotics enters a new era with ROS2, high-fidelity simulation becomes critical. Isaac Sim offers photorealistic physics and rendering via USD (Universal Scene Description), enabling:
*   **Navigation**: Testing SLAM and Nav2 stacks in photorealistic environments.
*   **Manipulation**: Visualizing MoveIt2 motion planning with the 6-DOF arm.
*   **Synthetic Data**: Generating labeled datasets for AI training.

## 1.3 Target Audience
*   **ROS2 Developers**: Migrating URDFs and control logic from Gazebo/Classic to Isaac Sim.
*   **AI Researchers**: Utilizing **Isaac Gym** or **Replicator** for Reinforcement Learning.
*   **Students**: Learning the specific pipeline of *Import -> Bridge -> Simulate*.

### Sample Visualization
Below is an example of what the simulation environment looks like when fully configured.

[![Isaac Sim Video Tutorial](https://img.youtube.com/vi/tout_y-q-Xk/0.jpg)](https://www.youtube.com/watch?v=tout_y-q-Xk)
*Click the image above to watch a demo of Isaac Sim ROS2 Navigation.*
    `,
    contentJp: `
# 1. はじめに

## 1.1 ドキュメント概要
本ドキュメントは、**NVIDIA Isaac Sim** と **ROS2 Humble** を使用して **TurtleBot3 Lime** をシミュレーションするための実践ガイドです。公式の [Isaac Sim ROS2 Tutorial](https://docs.omniverse.nvidia.com/isaacsim/latest/ros2_tutorials/index.html) の内容をベースにしつつ、Lime特有の設定や構成に合わせて補足・適合させています。

![Isaac Sim シミュレーション画面](https://developer.nvidia.com/sites/default/files/akamai/isaac-sim/images/isaac-sim-nav2-header.jpg)

## 1.2 背景と目的
ROS2によるロボット工学の新時代において、高忠実度なシミュレーションは不可欠です。Isaac SimはUSD (Universal Scene Description) を介したフォトリアルな物理演算とレンダリングを提供し、以下を可能にします：
*   **ナビゲーション**: フォトリアルな環境でのSLAMおよびNav2スタックの検証。
*   **マニピュレーション**: 6軸アームを用いたMoveIt2モーションプランニングの可視化。
*   **合成データ (Synthetic Data)**: AIトレーニング用のアノテーション済みデータ生成。

## 1.3 対象読者 (ROS新時代、何のためのシミュレーションなのか)
*   **ROS2開発者**: Gazebo/ClassicからIsaac SimへURDFや制御ロジックを移行する方。
*   **AI研究者**: **Isaac Gym** や **Replicator** を用いて強化学習を行う方。
*   **学生**: *インポート -> ブリッジ -> シミュレーション* という具体的なパイプラインを学びたい方。

### 視覚化サンプル
設定完了後のシミュレーション環境のイメージです。

[![Isaac Sim 動画チュートリアル](https://img.youtube.com/vi/tout_y-q-Xk/0.jpg)](https://www.youtube.com/watch?v=tout_y-q-Xk)
*上の画像をクリックすると、Isaac Sim ROS2 Navigationのデモ動画（YouTube）が開きます。*
    `
  },
  {
    id: 'env-setup',
    titleEn: '2. Environment & Setup',
    titleJp: '2. 環境準備と基本設定',
    contentEn: `
# 2. Environment Preparation

## 2.1 Software & Hardware Requirements
*   **OS**: Ubuntu 22.04 LTS
*   **GPU**: NVIDIA RTX 30 Series or newer (VRAM 8GB+)
*   **Driver**: NVIDIA Driver 535+
*   **Isaac Sim Version**: 2023.1.1 or later
*   **ROS2 Distribution**: Humble Hawksbill

### Docker Container Setup
Using the official container ensures compatibility with the ROS2 Bridge.
**Note**: To see the GUI on Linux, we must pass the X11 display environment variables.

\`\`\`bash
# Pull the official Isaac Sim ROS2 container
docker pull nvcr.io/nvidia/isaac-sim:2023.1.1-ros2_humble

# Run container (with GUI support)
docker run --name isaac-sim --entrypoint bash -it --gpus all \
    -e "ACCEPT_EULA=Y" \
    --network=host \
    -e DISPLAY=$DISPLAY \
    -v /tmp/.X11-unix:/tmp/.X11-unix \
    -v ~/docker/isaac-sim/cache/kit:/isaac-sim/kit/cache:rw \
    nvcr.io/nvidia/isaac-sim:2023.1.1-ros2_humble
\`\`\`

## 2.2 Enabling the ROS2 Bridge
Before doing anything, the **ROS2 Bridge** extension must be enabled inside Isaac Sim.

1.  Go to **Window** > **Extensions**.
2.  Search for \`isaac.ros2_bridge\`.
3.  Toggle the **Enabled** switch.
4.  *Optional*: Enable \`isaac.ros2_bridge.graph\` for OmniGraph nodes.

Verify it's working by checking if the \`ROS2 Context\` node is available in the Action Graph editor.

## 2.3 TurtleBot3 Lime Overview
Clone the customized repository:
\`\`\`bash
git clone https://github.com/momoiorg-repository/Turtlebot3_Lime_IsaacSim_Humble.git
\`\`\`
This repository contains the \`turtlebot3_lime.urdf\` specifically tuned for Isaac Sim's physics engine.
    `,
    contentJp: `
# 2. 環境準備と基本設定

## 2.1 必要なソフトウェアとハードウェア要件
*   **OS**: Ubuntu 22.04 LTS
*   **GPU**: NVIDIA RTX 30シリーズ以上 (VRAM 8GB以上推奨)
*   **ドライバ**: NVIDIA Driver 535以降
*   **Isaac Simバージョン**: 2023.1.1 以降
*   **ROS2ディストリビューション**: Humble Hawksbill

### Dockerコンテナの作成方法
公式コンテナを使用することで、ROS2 Bridgeとの互換性を確保できます。
**注意**: Linux上でGUIを表示するには、X11ディスプレイ環境変数を渡す必要があります。

\`\`\`bash
# Isaac Sim ROS2 公式コンテナのプル
docker pull nvcr.io/nvidia/isaac-sim:2023.1.1-ros2_humble

# コンテナの起動 (GUIサポート付き)
docker run --name isaac-sim --entrypoint bash -it --gpus all \
    -e "ACCEPT_EULA=Y" \
    --network=host \
    -e DISPLAY=$DISPLAY \
    -v /tmp/.X11-unix:/tmp/.X11-unix \
    -v ~/docker/isaac-sim/cache/kit:/isaac-sim/kit/cache:rw \
    nvcr.io/nvidia/isaac-sim:2023.1.1-ros2_humble
\`\`\`

## 2.2 ROS2 Bridgeの有効化 (重要)
作業を始める前に、Isaac Sim内で **ROS2 Bridge** 拡張機能を有効にする必要があります。

1.  メニューの **Window** > **Extensions** を開きます。
2.  検索バーに \`isaac.ros2_bridge\` と入力します。
3.  **Enabled** スイッチをオンにします。
4.  *オプション*: OmniGraphノード用に \`isaac.ros2_bridge.graph\` も有効か確認します。

Action Graphエディタで \`ROS2 Context\` ノードが利用可能になっていれば、設定完了です。

## 2.3 TurtleBot3 Limeの概要と準備
カスタムリポジトリをクローンします：
\`\`\`bash
git clone https://github.com/momoiorg-repository/Turtlebot3_Lime_IsaacSim_Humble.git
\`\`\`
このリポジトリには、Isaac Simの物理エンジン向けに調整された \`turtlebot3_lime.urdf\` が含まれています。
    `
  },
  {
    id: 'import-process',
    titleEn: '3. Import Process',
    titleJp: '3. Isaac Simへの導入プロセス',
    contentEn: `
# 3. Import Process to Isaac Sim

## 3.1 Importing URDF
Isaac Sim provides a powerful **URDF Importer** extension. Follow these specific settings to ensure the Lime robot behaves correctly physically.

1.  Open **Isaac Utils** > **Workflows** > **URDF Importer**.
2.  **Input File**: Select \`turtlebot3_lime.urdf\`.
3.  **Import Settings**:
    *   **Merge Fixed Joints**: \`Checked\` (Reduces computation load)
    *   **Fix Base Link**: \`Unchecked\` (Crucial for mobile robots; if checked, the robot will stick to the ground)
    *   **Self Collision**: \`Unchecked\` (Usually handled by collision meshes)
    *   **Joint Drive Type**:
        *   Set to \`Velocity\` for Wheel Joints.
        *   Set to \`Position\` for Arm Joints.

## 3.2 Post-Import Configuration
After importing, the robot converts to USD format. You may need to adjust:
*   **Physics API**: Add \`Physics Articulation Root\` to the base link if missing.
*   **Joint Friction/Damping**: Increase friction on wheel joints if the robot drifts endlessly.
*   **Mass Properties**: Verify the calculated mass in the Property tab to avoid unstable physics.
    `,
    contentJp: `
# 3. Isaac Simへの導入プロセス

## 3.1 URDFのインポート手順
Isaac Simは強力な **URDF Importer** 拡張機能を提供しています。Limeロボットの物理挙動を正しく動作させるため、以下の設定に従ってください。

1.  **Isaac Utils** > **Workflows** > **URDF Importer** を開きます。
2.  **Input File**: \`turtlebot3_lime.urdf\` を選択します。
3.  **Import Settings (インポート設定)**:
    *   **Merge Fixed Joints**: \`チェックを入れる\` (計算負荷を軽減します)
    *   **Fix Base Link**: \`チェックを外す\` (移動ロボットには必須です。チェックが入っていると地面に固定されます)
    *   **Self Collision**: \`チェックを外す\` (通常はコリジョンメッシュで処理されます)
    *   **Joint Drive Type**:
        *   ホイールのジョイントは \`Velocity\` に設定。
        *   アームのジョイントは \`Position\` に設定。

## 3.2 インポート後の構成確認
インポート後、ロボットはUSD形式に変換されます。以下の調整が必要になる場合があります：
*   **Physics API**: ベースリンクに \`Physics Articulation Root\` が適用されているか確認します。
*   **Joint Friction/Damping**: ロボットが滑り続ける場合、ホイールジョイントの摩擦(Friction)を上げます。
*   **Mass Properties**: 物理挙動の不安定さを避けるため、プロパティタブで計算された質量を確認します。
    `
  },
  {
    id: 'robot-movement',
    titleEn: '4. Robot Movement (Action Graph)',
    titleJp: '4. Isaac Sim上のロボットの移動',
    contentEn: `
# 4. Robot Movement in Isaac Sim

## 4.1 Configuring the Action Graph
Unlike Gazebo which often uses plugins defined in XML, Isaac Sim uses **OmniGraph** (Action Graph) to connect ROS2 messages to USD physics properties.

Open **Window** > **Visual Scripting** > **Action Graph** and create a new graph.

### Key Nodes Structure
1.  **On Playback Tick**: Triggers the graph every simulation frame.
2.  **ROS2 Context**: Initializes the ROS2 domain ID.
3.  **ROS2 Subscribe Twist**:
    *   *Topic Name*: \`/cmd_vel\`
    *   *Output*: Linear and Angular vectors.
4.  **Scale To From Stage Units**: Converts ROS meters to Isaac Sim centimeters (usually x100).
5.  **Break 3-Vector**: Splits the Linear and Angular vectors into X, Y, Z components.
6.  **Differential Controller**:
    *   Calculates wheel velocities.
    *   *Inputs*: **Wheel Radius** (e.g., 0.033m) and **Track Width** (e.g., 0.16m). Verify these in your URDF!
7.  **Articulation Controller**:
    *   Applies the calculated velocity commands to the specific joints (\`wheel_left_joint\`, \`wheel_right_joint\`).

## 4.2 Verifying Movement
1.  Press **Play** in Isaac Sim.
2.  Open a terminal and publish a Twist message:
\`\`\`bash
ros2 topic pub /cmd_vel geometry_msgs/msg/Twist "{linear: {x: 0.2}, angular: {z: 0.1}}"
\`\`\`
The robot in the viewport should start moving in a circle.
    `,
    contentJp: `
# 4. Isaac Sim上のロボットの移動

## 4.1 Action Graphの設定 (OmniGraph)
XMLでプラグインを定義するGazeboとは異なり、Isaac Simでは **OmniGraph** (Action Graph) を使用してROS2メッセージをUSDの物理プロパティに接続します。

**Window** > **Visual Scripting** > **Action Graph** を開き、新しいグラフを作成します。

### 主要ノードの構成
1.  **On Playback Tick**: シミュレーションフレームごとにグラフをトリガーします。
2.  **ROS2 Context**: ROS2ドメインIDを初期化します。
3.  **ROS2 Subscribe Twist**:
    *   *Topic Name*: \`/cmd_vel\`
    *   *Output*: 線形(Linear)および角度(Angular)ベクトル。
4.  **Scale To From Stage Units**: ROSのメートル単位をIsaac Simのセンチメートル単位に変換します（通常は100倍）。
5.  **Break 3-Vector**: ベクトルをX, Y, Z成分に分解します。
6.  **Differential Controller**:
    *   左右のホイール速度を計算します。
    *   *Inputs*: **ホイール半径 (Wheel Radius)** (例: 0.033m) と **トレッド幅 (Wheel Distance)** (例: 0.16m) をURDFの値に合わせて正確に入力してください。
7.  **Articulation Controller**:
    *   計算された速度コマンドを特定のジョイント (\`wheel_left_joint\`, \`wheel_right_joint\`) に適用します。

## 4.2 動作確認
1.  Isaac Simで **Play** を押します。
2.  ターミナルを開き、Twistメッセージをパブリッシュします：
\`\`\`bash
ros2 topic pub /cmd_vel geometry_msgs/msg/Twist "{linear: {x: 0.2}, angular: {z: 0.1}}"
\`\`\`
ビューポート内のロボットが旋回を開始するはずです。
    `
  },
  {
    id: 'sensors',
    titleEn: '5. Sensors & Peripherals',
    titleJp: '5. センサーおよび周辺機器のシミュレーション',
    contentEn: `
# 5. Sensors and Simulation

To utilize the robot for navigation or learning, we need to bridge sensor data to ROS2. OmniGraph provides "Helper" nodes that simplify this pipeline.

## 5.1 System Sensors (TF and Clock)
Synchronizing time and transforms is mandatory for ROS2 Navigation.

*   **ROS2 Publish Clock**: Publishes simulation time to \`/clock\`. Ensure \`use_sim_time\` is true in your ROS2 nodes.
*   **ROS2 Publish Transform Tree**: Publishes the TF tree. You must set the *Parent Prim* (usually World) and *Target Prim* (Robot Base).

## 5.2 LiDAR Setup
The **ROS2 RTX Lidar Helper** node performs ray-casting (or full RTX simulation) and publishes \`sensor_msgs/LaserScan\`.
*   *Type*: LaserScan or PointCloud2.
*   *Topic Name*: \`/scan\`.
*   *FrameId*: \`lidar_link\` (Make sure this link exists in your URDF).

## 5.3 Camera Setup
Use the **ROS2 Camera Helper** node attached to the camera prim.
*   Can publish RGB, Depth, and CameraInfo simultaneously.
*   Crucial for Visual SLAM or AI vision tasks.

## 5.4 Data Acquisition for AI (Imitation Learning & RL)
Modern robotics (Robot Learning) trends are shifting from pure RL to **Imitation Learning**.
*   **Data Collection**: Use Isaac Sim's **Recorder** or Python API to save RGB images + Joint States + Action commands.
*   **Training**: Formats like HDF5 or Robomimic datasets are commonly used.
*   **Reinforcement Learning**: For RL, use **Isaac Gym** or **Omniverse Replicator** to bypass ROS2 latency and train directly on GPU tensors.
    `,
    contentJp: `
# 5. センサーおよび周辺機器のシミュレーション

ロボットをナビゲーションや学習に使用するには、センサーデータをROS2にブリッジする必要があります。OmniGraphには、このパイプラインを簡略化する「Helper」ノードが用意されています。

## 5.1 システムセンサー (TF と Clock)
ROS2ナビゲーションにおいて、時間と座標変換（TF）の同期は必須です。

*   **ROS2 Publish Clock**: シミュレーション時間を \`/clock\` にパブリッシュします。ROS2ノード側で \`use_sim_time\` をtrueに設定してください。
*   **ROS2 Publish Transform Tree**: TFツリーをパブリッシュします。*Parent Prim*（通常はWorld）と *Target Prim*（ロボットのベース）を設定する必要があります。

## 5.2 LiDAR (ライダー) の設定
**ROS2 RTX Lidar Helper** ノードを使用すると、レイキャスティング（または完全なRTXシミュレーション）を実行し、\`sensor_msgs/LaserScan\` をパブリッシュできます。
*   *Type*: LaserScan または PointCloud2。
*   *Topic Name*: \`/scan\`。
*   *FrameId*: \`lidar_link\` (URDF内にこのLinkが存在することを確認してください)。

## 5.3 カメラの設定
カメライプに **ROS2 Camera Helper** ノードを接続して使用します。
*   RGB、Depth、CameraInfoを同時にパブリッシュ可能です。
*   Visual SLAMやAIビジョンタスクに重要です。

## 5.4 AI/強化学習用のデータ取得 (模倣学習のトレンド)
近年のロボット学習（Robot Learning）は、純粋な強化学習だけでなく **模倣学習 (Imitation Learning)** がトレンドです。
*   **データ収集**: Isaac Simの **Recorder** やPython APIを使用して、RGB画像、ジョイント状態、アクションコマンドを同期して保存します。
*   **トレーニング**: HDF5形式やRobomimic互換のデータセットとして保存することが一般的です。
*   **強化学習 (RL)**: RLを行う場合は、ROS2の通信遅延を回避するため、**Isaac Gym** や **Omniverse Replicator** を使用してGPUテンソル上で直接トレーニングします。
    `
  },
  {
    id: 'arm-control',
    titleEn: '6. 6-DOF Arm Control',
    titleJp: '6. 6軸自由アームの動作制御',
    contentEn: `
# 6. 6-DOF Arm Control

## 6.1 Basic Principles
Controlling a manipulator in Isaac Sim requires two main data streams:
1.  **State Feedback**: The robot reporting where its joints currently are (\`/joint_states\`).
2.  **Command Execution**: The robot accepting trajectory commands (\`/joint_trajectory\`).

## 6.2 MoveIt2 Integration
To use MoveIt2 with Isaac Sim:

### Joint State Publisher
Add a **ROS2 Publish Joint State** node in the Action Graph.
*   *Target Prim*: The robot articulation root.
*   *Topic*: \`/joint_states\`.

### Follow Joint Trajectory
The standard approach is to use the **ROS2 Control** bridge or a simple subscriber action graph.
1.  **ROS2 Subscribe Joint Trajectory**: Listens to the trajectory coming from MoveIt.
2.  **Articulation Controller**:
    *   You must manually add the specific arm joints (e.g., \`joint1\`, \`joint2\`, \`joint3\`, \`joint4\`, \`gripper\`) to the controller's target list.
3.  *Note*: For complex arms, ensuring the **Stiffness** and **Damping** parameters on the joints are correctly tuned is vital for smooth motion execution.
    `,
    contentJp: `
# 6. 6軸自由アームの動作制御

## 6.1 基本原理
Isaac Simでマニピュレータを制御するには、主に2つのデータストリームが必要です：
1.  **状態フィードバック (State Feedback)**: ロボットが現在の関節位置を報告する (\`/joint_states\`)。
2.  **コマンド実行 (Command Execution)**: ロボットが軌道コマンドを受け取る (\`/joint_trajectory\`)。

## 6.2 MoveIt2 との統合
MoveIt2をIsaac Simで使用するための構成：

### Joint State Publisher (関節状態のパブリッシュ)
Action Graphに **ROS2 Publish Joint State** ノードを追加します。
*   *Target Prim*: ロボットのArticulation Rootを指定。
*   *Topic*: \`/joint_states\`。

### Follow Joint Trajectory (軌道追従)
標準的なアプローチは、**ROS2 Control** ブリッジまたは単純なサブスクライバーAction Graphを使用することです。
1.  **ROS2 Subscribe Joint Trajectory**: MoveItから送信される軌道を受信します。
2.  **Articulation Controller**:
    *   アームの各関節名（例: \`joint1\`, \`joint2\`, \`joint3\`, \`joint4\`, \`gripper\`）をターゲットリストに手動で追加する必要があります。
3.  *注意*: 複雑なアームの場合、スムーズな動作実行のために、各関節の **Stiffness (剛性)** と **Damping (減衰)** パラメータを適切に調整することが極めて重要です。
    `
  }
];