import * as THREE from 'three';

const lineMaterial = () => new THREE.LineBasicMaterial({ color: 0xffffff });

function addFrame(group, size, position, rotation = [0, 0, 0]) {
  const frameGroup = new THREE.Group();

  const [w, h, d] = size;

  const material = new THREE.MeshStandardMaterial({
    color: 0x66ccff,
    emissive: 0x2266aa,
    emissiveIntensity: 1.2,
    metalness: 0.15,
    roughness: 0.5
  });

  const radius = 5;

  function addBar(start, end) {
    const a = new THREE.Vector3(...start);
    const b = new THREE.Vector3(...end);

    const direction = new THREE.Vector3().subVectors(b, a);
    const length = direction.length();

    const geometry = new THREE.CylinderGeometry(
      radius,
      radius,
      length,
      8
    );

    const bar = new THREE.Mesh(geometry, material);

    bar.position.copy(a).add(b).multiplyScalar(0.5);

    bar.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.normalize()
    );

    frameGroup.add(bar);
  }

  const x = w / 2;
  const y = h / 2;
  const z = d / 2;

  const corners = [
    [-x, -y, -z], [x, -y, -z],
    [x, y, -z], [-x, y, -z],
    [-x, -y, z], [x, -y, z],
    [x, y, z], [-x, y, z]
  ];

  const edges = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7]
  ];

  edges.forEach(([a, b]) => {
    addBar(corners[a], corners[b]);
  });

  frameGroup.position.set(...position);
  frameGroup.rotation.set(...rotation);

  group.add(frameGroup);

  return frameGroup;
}

function createHomeModel() {
  const group = new THREE.Group();
  const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(500, 20, 10),
    new THREE.MeshStandardMaterial({ color: 0xffffff })
  );
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(600, 800, 32),
    new THREE.MeshLambertMaterial({ color: 0xffffff, side: THREE.DoubleSide })
  );
  ring.rotation.set(Math.PI / 2.3, Math.PI / 8, 0);
  group.add(sphere, ring);
  return group;
}


function createProjectsModel() {
  const group = new THREE.Group();

  addFrame(
    group,
    [390, 270, 250],
    [-210, 80, 0],
    [0.12, -0.22, 0.1]
  );

  addFrame(
    group,
    [290, 360, 220],
    [155, -80, 40],
    [-0.16, 0.28, -0.12]
  );

  addFrame(
    group,
    [180, 160, 300],
    [10, 250, -90],
    [0.22, 0.14, 0.08]
  );

  return group;
}

function createNetworkModel() {
  const group = new THREE.Group();

  // Irregular 3D node positions
  const nodes = [
    [0, 0, 0],       // Central node
    [-360, 180, 90],
    [280, 290, -120],
    [-290, -260, -80],
    [350, -170, 140],
    [80, 440, -170],
    [-120, 310, 220],
    [190, -390, -180],
    [-440, -80, 180],
    [430, 80, 250],
  ];

  const nodeGeometry = new THREE.SphereGeometry(55, 12, 8);

  const nodeMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0x333333
  });

  const linkMaterial = new THREE.MeshStandardMaterial({
    color: 0x66ccff,
    emissive: 0x2266aa,
    emissiveIntensity: 1.2,
    metalness: 0.2,
    roughness: 0.4
  });

  // Create nodes
  nodes.forEach((point, index) => {
    const node = new THREE.Mesh(nodeGeometry, nodeMaterial);

    node.position.set(...point);
    node.scale.setScalar(index === 0 ? 1.65 : 0.85);

    group.add(node);
  });

  // Explicit connections: local clusters + a few longer links
  const connections = [
    [0, 1],
    [0, 2],
    [1, 6],
    [1, 8],
    [2, 5],
    [2, 9],
    [3, 6],
    [3, 7],
    [3, 8],
    [4, 7],
    [4, 9],
    [5, 6],
    [5, 9],
    [6, 8],
    [7, 9],
    [0, 4],
  ];

  connections.forEach(([a, b]) => {
    const start = new THREE.Vector3(...nodes[a]);
    const end = new THREE.Vector3(...nodes[b]);

    const direction = new THREE.Vector3()
      .subVectors(end, start);

    const length = direction.length();

    const geometry = new THREE.CylinderGeometry(
      5, 5, length, 8
    );

    const link = new THREE.Mesh(geometry, linkMaterial);

    link.position.copy(start).add(end).multiplyScalar(0.5);

    link.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.normalize()
    );

    group.add(link);
  });

  return group;
}

function addBar(group, start, end, radius, material) {
  const a = new THREE.Vector3(...start);
  const b = new THREE.Vector3(...end);
  const direction = new THREE.Vector3().subVectors(b, a);
  const length = direction.length();
  const geometry = new THREE.CylinderGeometry(radius, radius, length, 8);
  const bar = new THREE.Mesh(geometry, material);
  bar.position.copy(a).add(b).multiplyScalar(0.5);
  bar.quaternion.setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    direction.normalize()
  );
  group.add(bar);
  return bar;
}

function createHomelabModel() {
  const group = new THREE.Group();
  group.userData.gentleMotion = true;
  group.userData.centered = true;

  const selectedBuildingMat = new THREE.MeshStandardMaterial({
    color: 0xd8f0ff,
    emissive: 0x5599dd,
    emissiveIntensity: 0.95,
    metalness: 0.15,
    roughness: 0.45
  });

  const idleBuildingMat = new THREE.MeshStandardMaterial({
    color: 0x7aa2c8,
    emissive: 0x223d59,
    emissiveIntensity: 0.65,
    metalness: 0.15,
    roughness: 0.55
  });

  const stageIdleMat = new THREE.MeshStandardMaterial({
    color: 0x7c9ec0,
    emissive: 0x0e1a26,
    emissiveIntensity: 0.12,
    roughness: 0.55
  });

  const stageActiveMat = new THREE.MeshStandardMaterial({
    color: 0xc8f77e,
    emissive: 0x24420c,
    emissiveIntensity: 0.22,
    roughness: 0.35
  });

  const gatewayActiveMat = new THREE.MeshStandardMaterial({
    color: 0xffd27a,
    emissive: 0x553a08,
    emissiveIntensity: 0.35,
    roughness: 0.3
  });

  const linkMat = new THREE.MeshStandardMaterial({
    color: 0xd8b8ff,
    emissive: 0x7a4cd9,
    emissiveIntensity: 1.15,
    roughness: 0.25
  });

  // Outer building frames: CENTRAL (Brazil-style brutalist tower) & SHANGRILA (apartment complex)
  const centralGroup = new THREE.Group();
  const centralX = -210;
  addFrame(centralGroup, [270, 110, 210], [centralX, -235, 0], [0, -0.18, 0]);
  addFrame(centralGroup, [205, 390, 175], [centralX, 15, 0], [0, -0.18, 0]);
  addFrame(centralGroup, [145, 85, 130], [centralX, 252, 0], [0, -0.18, 0]);
  addFrame(centralGroup, [65, 50, 65], [centralX, 320, 0], [0, -0.18, 0]);
  group.add(centralGroup);

  const shangrilaGroup = new THREE.Group();
  const shangrilaX = 210;
  addFrame(shangrilaGroup, [195, 295, 170], [shangrilaX - 45, -135, 15], [0, 0.16, 0]);
  addFrame(shangrilaGroup, [160, 230, 160], [shangrilaX + 85, -168, -20], [0, 0.16, 0]);
  addFrame(shangrilaGroup, [75, 42, 75], [shangrilaX - 45, 33, 15], [0, 0.16, 0]);
  group.add(shangrilaGroup);

  // Outside-world gateway node (MINISTRY only)
  const wanCentralPos = [-430, 180, 40];
  const wanGeo = new THREE.OctahedronGeometry(34, 0);
  const wanCentral = new THREE.Mesh(wanGeo, stageIdleMat);
  wanCentral.position.set(...wanCentralPos);
  group.add(wanCentral);

  // Stage cuboids mapped to confirmed services
  const stageCoords = {
    'central:MINISTRY': [centralX, 252, 0],
    'central:BUREAU': [centralX, 165, 0],
    'central:RECORDS': [centralX, 110, 0],
    'central:IDENTITY': [centralX, 55, 0],
    'central:RECREATION': [centralX, 0, 0],
    'central:RADIO': [centralX, -55, 0],
    'central:ASSEMBLY': [centralX, -110, 0],
    'central:CONTROL': [centralX, -235, 0],
    'shangrila:SAM': [shangrilaX - 45, -45, 15],
    'shangrila:HELPMANN-GRAFANA': [shangrilaX - 45, -125, 15],
    'shangrila:HELPMANN-PROMETHEUS': [shangrilaX + 85, -135, -20],
    'shangrila:HELPMANN-CADVISOR': [shangrilaX + 85, -210, -20],
  };

  const stageMeshes = {};
  Object.entries(stageCoords).forEach(([key, pos]) => {
    const isCentral = key.startsWith('central:');
    const size = isCentral ? [130, 34, 110] : [115, 36, 100];
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), stageIdleMat);
    mesh.position.set(...pos);
    mesh.rotation.y = isCentral ? -0.18 : 0.16;
    group.add(mesh);
    stageMeshes[key] = mesh;
  });

  // Confirmed full-chain links per stage:
  // - Services behind MINISTRY show: service -> MINISTRY -> outside world
  // - CONTROL (CENTRAL) uses SAM (SHANGRILA)
  // - HELPMANN shows full GRAFANA <-> PROMETHEUS <-> CADVISOR chain (not connected to SAM or CENTRAL)
  const cMinistry = stageCoords['central:MINISTRY'];
  const cBureau = stageCoords['central:BUREAU'];
  const cRecords = stageCoords['central:RECORDS'];
  const cIdentity = stageCoords['central:IDENTITY'];
  const cRecreation = stageCoords['central:RECREATION'];
  const cRadio = stageCoords['central:RADIO'];
  const cAssembly = stageCoords['central:ASSEMBLY'];
  const cControl = stageCoords['central:CONTROL'];
  const sSam = stageCoords['shangrila:SAM'];
  const sGrafana = stageCoords['shangrila:HELPMANN-GRAFANA'];
  const sPrometheus = stageCoords['shangrila:HELPMANN-PROMETHEUS'];
  const sCadvisor = stageCoords['shangrila:HELPMANN-CADVISOR'];

  const stageLinks = {
    'central:MINISTRY': [
      [cMinistry, wanCentralPos],
      [cMinistry, cBureau],
      [cMinistry, cRecords],
      [cMinistry, cIdentity],
      [cMinistry, cRecreation],
      [cMinistry, cRadio],
    ],
    'central:BUREAU': [[cBureau, cMinistry], [cMinistry, wanCentralPos]],
    'central:RECORDS': [[cRecords, cMinistry], [cMinistry, wanCentralPos]],
    'central:IDENTITY': [[cIdentity, cMinistry], [cMinistry, wanCentralPos]],
    'central:RECREATION': [[cRecreation, cMinistry], [cMinistry, wanCentralPos]],
    'central:RADIO': [[cRadio, cMinistry], [cMinistry, wanCentralPos]],
    'central:ASSEMBLY': [[cAssembly, wanCentralPos]],
    'central:CONTROL': [[cControl, sSam]],
    'shangrila:SAM': [[sSam, cControl]],
    'shangrila:HELPMANN-GRAFANA': [[sGrafana, sPrometheus], [sPrometheus, sCadvisor]],
    'shangrila:HELPMANN-PROMETHEUS': [[sPrometheus, sGrafana], [sPrometheus, sCadvisor]],
    'shangrila:HELPMANN-CADVISOR': [[sCadvisor, sPrometheus], [sPrometheus, sGrafana]],
  };

  const linkGroup = new THREE.Group();
  group.add(linkGroup);

  const linkMeshesByKey = {};
  const offsetFront = (pos) => [pos[0], pos[1], pos[2] + 65];
  Object.entries(stageLinks).forEach(([key, segments]) => {
    linkMeshesByKey[key] = segments.map(([from, to]) => {
      const bar = addBar(linkGroup, offsetFront(from), offsetFront(to), 9, linkMat);
      bar.visible = false;
      return bar;
    });
  });

  let activeKey = null;
  const applySelection = ({ hostId, serviceName } = {}) => {
    const nextKey = hostId && serviceName ? `${hostId}:${serviceName}` : 'central:MINISTRY';
    if (activeKey === nextKey) return;
    activeKey = nextKey;

    const isCentralSelected = nextKey.startsWith('central:');
    centralGroup.traverse((obj) => {
      if (obj.isMesh) obj.material = isCentralSelected ? selectedBuildingMat : idleBuildingMat;
    });
    shangrilaGroup.traverse((obj) => {
      if (obj.isMesh) obj.material = !isCentralSelected ? selectedBuildingMat : idleBuildingMat;
    });

    Object.entries(stageMeshes).forEach(([key, mesh]) => {
      mesh.material = key === nextKey ? stageActiveMat : stageIdleMat;
    });

    Object.entries(linkMeshesByKey).forEach(([key, bars]) => {
      const visible = key === nextKey;
      bars.forEach((bar) => {
        bar.visible = visible;
      });
    });

    const segments = stageLinks[nextKey] || [];
    const hasOutsideLink = segments.some(([from, to]) => from === wanCentralPos || to === wanCentralPos);
    wanCentral.material = hasOutsideLink ? gatewayActiveMat : stageIdleMat;
  };

  applySelection({ hostId: 'central', serviceName: 'MINISTRY' });
  group.userData.onSelect = applySelection;

  return group;
}

const sceneModels = {
  '/': createHomeModel,
  '/work': createProjectsModel,
  '/about': createNetworkModel,
  '/homelab': createHomelabModel,
};

export function createBackgroundModel(pathname) {
  const route = pathname.replace(/\/$/, '') || '/';
  const sceneRoute = Object.keys(sceneModels).find((candidate) => (
    candidate !== '/' && (route === candidate || route.startsWith(`${candidate}/`))
  )) || route;
  const createModel = sceneModels[sceneRoute] || createHomeModel;
  return createModel();
}

export function disposeBackgroundModel(group) {
  group.traverse((object) => {
    object.geometry?.dispose();
    if (Array.isArray(object.material)) {
      object.material.forEach((material) => material.dispose());
    } else {
      object.material?.dispose();
    }
  });
}
