// Premium Mobile-Optimized 3D Community with Custom GLB Model - Fixed Version
class Premium3DCommunityWithCustomModel {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.controls = null;
        this.customModel = null;
        this.buildings = [];
        this.animatedElements = {
            cars: [],
            people: [],
            pets: [],
            birds: []
        };
        this.currentSection = 1;
        this.totalSections = 11;
        this.isAutoTour = true;
        this.isDayTime = true;
        this.currentWeather = 'clear';
        this.isLoading = true;
        this.autoTourTimer = null;
        this.sectionDuration = 8000;
        this.isMobile = window.innerWidth <= 768;
        this.performanceLevel = this.detectPerformanceLevel();
        this.isWireframe = false;
        
        // Animation and timing
        this.clock = new THREE.Clock();
        this.animationId = null;
        
        // Weather and lighting
        this.ambientLight = null;
        this.sunLight = null;
        this.weather = {
            particles: null,
            intensity: 1.0
        };
        
        // Performance tracking
        this.materials = [];
        this.geometries = [];
        
        // GLB Model configuration
        this.modelConfig = {
            url: "https://drive.google.com/uc?export=download&id=18O54fYsrVBEjKtgXX-ZFFJsgAETzAG_N",
            fallbackUrl: "https://drive.google.com/file/d/18O54fYsrVBEjKtgXX-ZFFJsgAETzAG_N/view?usp=sharing",
            position: [0, 0, 0],
            scale: [1, 1, 1],
            rotation: [0, 0, 0],
            loaded: false,
            polygonCount: 0,
            materialCount: 0,
            usesFallback: false
        };
        
        // GLTFLoader
        this.gltfLoader = null;
        
        // Section data focused on custom building
        this.sectionData = [
            {
                id: 1,
                name: "Welcome to Your Smart Community",
                description: "Aerial overview of your custom building design in a thriving community setting",
                camera: { position: [50, 80, 50], target: [0, 10, 0] },
                duration: 8000
            },
            {
                id: 2,
                name: "Advanced Security & Access Control",
                description: "Explore the security features and visitor management systems of your building",
                camera: { position: [-20, 15, 20], target: [0, 5, 0] },
                duration: 10000
            },
            {
                id: 3,
                name: "Digital Payment & Management Hub",
                description: "Administrative areas with integrated financial management systems",
                camera: { position: [25, 20, -15], target: [0, 8, 0] },
                duration: 10000
            },
            {
                id: 4,
                name: "Smart Living Spaces",
                description: "Residential areas with home automation and IoT integration",
                camera: { position: [15, 25, 25], target: [0, 12, 0] },
                duration: 10000
            },
            {
                id: 5,
                name: "Premium Amenities & Recreation",
                description: "Community facilities and recreational spaces for residents",
                camera: { position: [-30, 18, 10], target: [0, 6, 0] },
                duration: 10000
            },
            {
                id: 6,
                name: "Social & Community Spaces",
                description: "Areas designed for community engagement and social interaction",
                camera: { position: [10, 15, -25], target: [0, 8, 0] },
                duration: 10000
            },
            {
                id: 7,
                name: "Service & Maintenance Areas",
                description: "Behind-the-scenes facilities that keep the community running smoothly",
                camera: { position: [-15, 12, -20], target: [0, 4, 0] },
                duration: 10000
            },
            {
                id: 8,
                name: "Communication & Technology Hub",
                description: "Advanced infrastructure supporting smart community features",
                camera: { position: [30, 25, 15], target: [0, 10, 0] },
                duration: 10000
            },
            {
                id: 9,
                name: "Management & Analytics Center",
                description: "Central command for community operations and data insights",
                camera: { position: [-25, 30, -10], target: [0, 15, 0] },
                duration: 10000
            },
            {
                id: 10,
                name: "Innovation & Future Features",
                description: "Cutting-edge technology integration and forward-thinking design",
                camera: { position: [35, 22, 30], target: [0, 12, 0] },
                duration: 10000
            },
            {
                id: 11,
                name: "Complete Community Experience",
                description: "Your building as the centerpiece of a thriving, connected community",
                camera: { position: [60, 100, 60], target: [0, 20, 0] },
                duration: 12000
            }
        ];

        this.init();
    }

    detectPerformanceLevel() {
        try {
            const isMobile = /mobile|android|ios/i.test(navigator.userAgent);
            const deviceMemory = navigator.deviceMemory || 4;
            
            if (isMobile && deviceMemory < 4) return 'low';
            if (isMobile && deviceMemory >= 4) return 'medium';
            if (!isMobile && deviceMemory >= 8) return 'high';
            
            return 'medium';
        } catch (error) {
            console.warn('Performance detection failed:', error);
            return 'medium';
        }
    }

    async init() {
        console.log('Initializing Premium 3D Community with Custom Model...');
        
        try {
            // Check Three.js availability
            if (typeof THREE === 'undefined') {
                throw new Error('Three.js library not loaded');
            }

            this.updateLoadingProgress(5, "Initializing 3D scene...");
            await this.setup3DScene();
            
            this.updateLoadingProgress(15, "Setting up GLTFLoader...");
            this.setupGLTFLoader();
            
            this.updateLoadingProgress(25, "Loading custom building model...");
            await this.loadCustomModel();
            
            this.updateLoadingProgress(50, "Creating community environment...");
            await this.createCommunityEnvironment();
            
            this.updateLoadingProgress(65, "Setting up lighting system...");
            await this.setupLighting();
            
            this.updateLoadingProgress(80, "Adding animated elements...");
            await this.createAnimatedElements();
            
            this.updateLoadingProgress(90, "Setting up controls...");
            await this.setupEventListeners();
            
            this.updateLoadingProgress(100, "Starting presentation...");
            await this.startPresentation();
            
            setTimeout(() => this.hideLoadingScreen(), 1000);
            
            console.log('3D Community initialized successfully');
        } catch (error) {
            console.error('Error initializing 3D community:', error);
            // Don't show error dialog, just continue with fallback
            this.createFallbackModel();
            await this.continueFallbackInit();
        }
    }

    async continueFallbackInit() {
        try {
            this.updateLoadingProgress(50, "Creating community environment...");
            await this.createCommunityEnvironment();
            
            this.updateLoadingProgress(65, "Setting up lighting system...");
            await this.setupLighting();
            
            this.updateLoadingProgress(80, "Adding animated elements...");
            await this.createAnimatedElements();
            
            this.updateLoadingProgress(90, "Setting up controls...");
            await this.setupEventListeners();
            
            this.updateLoadingProgress(100, "Starting presentation...");
            await this.startPresentation();
            
            setTimeout(() => this.hideLoadingScreen(), 1000);
        } catch (error) {
            console.error('Fallback initialization failed:', error);
            setTimeout(() => this.hideLoadingScreen(), 1000);
        }
    }

    updateLoadingProgress(progress, stage = "") {
        const loadingBar = document.querySelector('.loading-bar');
        const loadingStage = document.getElementById('loading-stage');
        const loadingPercentage = document.getElementById('loading-percentage');
        
        if (loadingBar) {
            loadingBar.style.width = `${progress}%`;
        }
        if (loadingStage && stage) {
            loadingStage.textContent = stage;
        }
        if (loadingPercentage) {
            loadingPercentage.textContent = `${progress}%`;
        }
    }

    async setup3DScene() {
        const canvas = document.getElementById('three-canvas');
        
        if (!canvas) {
            throw new Error('Canvas element not found');
        }

        try {
            // Scene setup
            this.scene = new THREE.Scene();
            this.scene.background = new THREE.Color(this.isDayTime ? 0x87CEEB : 0x1a1a2e);
            this.scene.fog = new THREE.Fog(this.scene.background.getHex(), 50, 300);

            // Camera
            this.camera = new THREE.PerspectiveCamera(
                this.isMobile ? 60 : 50,
                window.innerWidth / window.innerHeight,
                1,
                500
            );
            this.camera.position.set(50, 80, 50);

            // Renderer
            const rendererOptions = {
                canvas: canvas,
                antialias: this.performanceLevel === 'high',
                alpha: false,
                powerPreference: this.isMobile ? "default" : "high-performance",
                preserveDrawingBuffer: false,
                failIfMajorPerformanceCaveat: false
            };

            this.renderer = new THREE.WebGLRenderer(rendererOptions);
            
            if (!this.renderer) {
                throw new Error('WebGL renderer could not be created');
            }
            
            this.renderer.setSize(window.innerWidth, window.innerHeight);
            this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            
            // Enable shadows for better performance levels
            if (this.performanceLevel !== 'low') {
                this.renderer.shadowMap.enabled = true;
                this.renderer.shadowMap.type = THREE.PCFShadowMap;
            }
            
            this.renderer.outputColorSpace = THREE.SRGBColorSpace;

            // Controls
            if (typeof THREE.OrbitControls !== 'undefined') {
                this.controls = new THREE.OrbitControls(this.camera, canvas);
                this.controls.enableDamping = true;
                this.controls.dampingFactor = 0.05;
                this.controls.minDistance = 10;
                this.controls.maxDistance = 200;
                this.controls.maxPolarAngle = Math.PI / 2.2;
                this.controls.target.set(0, 0, 0);
                this.controls.enablePan = !this.isMobile;
                this.controls.update();
            }

            console.log('3D Scene setup completed');
        } catch (error) {
            throw new Error(`Failed to setup 3D scene: ${error.message}`);
        }
    }

    setupGLTFLoader() {
        try {
            if (typeof THREE.GLTFLoader !== 'undefined') {
                this.gltfLoader = new THREE.GLTFLoader();
                console.log('GLTFLoader initialized');
            } else {
                console.warn('GLTFLoader not available, will use fallback model');
                this.gltfLoader = null;
            }
        } catch (error) {
            console.warn('Failed to initialize GLTFLoader, using fallback:', error);
            this.gltfLoader = null;
        }
    }

    async loadCustomModel() {
        console.log('Attempting to load custom GLB model from Google Drive...');
        
        if (!this.gltfLoader) {
            console.log('GLTFLoader not available, using fallback model');
            this.createFallbackModel();
            return;
        }
        
        return new Promise((resolve) => {
            const primaryUrl = this.modelConfig.url;
            
            // Set a timeout to prevent hanging
            const timeout = setTimeout(() => {
                console.warn('Model loading timeout, using fallback');
                this.createFallbackModel();
                resolve();
            }, 10000); // 10 second timeout
            
            try {
                this.gltfLoader.load(
                    primaryUrl,
                    // onLoad
                    (gltf) => {
                        clearTimeout(timeout);
                        console.log('Custom model loaded successfully:', gltf);
                        this.processLoadedModel(gltf);
                        resolve();
                    },
                    // onProgress
                    (progress) => {
                        if (progress.lengthComputable) {
                            const percentComplete = (progress.loaded / progress.total) * 100;
                            this.updateLoadingProgress(25 + (percentComplete * 0.25), `Loading model: ${Math.round(percentComplete)}%`);
                        }
                    },
                    // onError
                    (error) => {
                        clearTimeout(timeout);
                        console.warn('Failed to load custom model, using fallback:', error);
                        this.createFallbackModel();
                        resolve();
                    }
                );
            } catch (error) {
                clearTimeout(timeout);
                console.warn('Error during model loading setup:', error);
                this.createFallbackModel();
                resolve();
            }
        });
    }

    processLoadedModel(gltf) {
        try {
            this.customModel = gltf.scene;
            
            // Calculate model statistics
            let polygonCount = 0;
            let materialCount = 0;
            const materials = new Set();
            
            this.customModel.traverse((child) => {
                if (child.isMesh) {
                    if (child.geometry) {
                        const positions = child.geometry.attributes.position;
                        if (positions) {
                            polygonCount += positions.count / 3;
                        }
                    }
                    if (child.material) {
                        materials.add(child.material);
                    }
                    
                    // Enable shadows
                    if (this.performanceLevel !== 'low') {
                        child.castShadow = true;
                        child.receiveShadow = true;
                    }
                }
            });
            
            materialCount = materials.size;
            
            // Apply configuration
            this.customModel.position.set(...this.modelConfig.position);
            this.customModel.scale.set(...this.modelConfig.scale);
            this.customModel.rotation.set(...this.modelConfig.rotation);
            
            // Auto-scale if model is too large or too small
            const box = new THREE.Box3().setFromObject(this.customModel);
            const size = box.getSize(new THREE.Vector3());
            const maxDimension = Math.max(size.x, size.y, size.z);
            
            if (maxDimension > 50) {
                const scale = 30 / maxDimension;
                this.customModel.scale.multiplyScalar(scale);
            } else if (maxDimension < 5) {
                const scale = 15 / maxDimension;
                this.customModel.scale.multiplyScalar(scale);
            }
            
            // Center the model
            const center = box.getCenter(new THREE.Vector3());
            this.customModel.position.sub(center);
            
            this.scene.add(this.customModel);
            
            // Update model info
            this.modelConfig.loaded = true;
            this.modelConfig.polygonCount = Math.round(polygonCount);
            this.modelConfig.materialCount = materialCount;
            this.modelConfig.usesFallback = false;
            
            this.updateModelInfo();
            
            console.log(`Custom model processed - Polygons: ${this.modelConfig.polygonCount}, Materials: ${this.modelConfig.materialCount}`);
            
        } catch (error) {
            console.error('Error processing loaded model:', error);
            this.createFallbackModel();
        }
    }

    createFallbackModel() {
        console.log('Creating fallback building model...');
        
        try {
            // Create a premium fallback building
            const group = new THREE.Group();
            group.name = "Premium Fallback Building";
            
            // Main building structure with multiple sections
            const mainBuilding = new THREE.Mesh(
                this.trackResource(new THREE.BoxGeometry(15, 25, 10)),
                this.trackResource(new THREE.MeshLambertMaterial({ color: 0x4A90E2 }))
            );
            mainBuilding.position.y = 12.5;
            mainBuilding.castShadow = this.performanceLevel !== 'low';
            mainBuilding.receiveShadow = this.performanceLevel !== 'low';
            group.add(mainBuilding);
            
            // Side wings
            const leftWing = new THREE.Mesh(
                this.trackResource(new THREE.BoxGeometry(8, 18, 8)),
                this.trackResource(new THREE.MeshLambertMaterial({ color: 0x5BA3F5 }))
            );
            leftWing.position.set(-12, 9, 0);
            group.add(leftWing);
            
            const rightWing = new THREE.Mesh(
                this.trackResource(new THREE.BoxGeometry(8, 20, 8)),
                this.trackResource(new THREE.MeshLambertMaterial({ color: 0x5BA3F5 }))
            );
            rightWing.position.set(12, 10, 0);
            group.add(rightWing);
            
            // Add detailed windows
            this.addDetailedWindows(group);
            
            // Add roof structures
            this.addRoofStructures(group);
            
            // Add entrance
            this.addEntrance(group);
            
            this.customModel = group;
            this.scene.add(this.customModel);
            
            // Update model info
            this.modelConfig.loaded = true;
            this.modelConfig.polygonCount = 156; // Approximate for detailed geometry
            this.modelConfig.materialCount = 5;
            this.modelConfig.usesFallback = true;
            
            this.updateModelInfo();
            
            console.log('Premium fallback building model created successfully');
            
        } catch (error) {
            console.error('Error creating fallback model:', error);
        }
    }

    addDetailedWindows(group) {
        const windowMaterial = this.trackResource(new THREE.MeshBasicMaterial({ 
            color: this.isDayTime ? 0xFFFFDD : 0x4169E1,
            transparent: true,
            opacity: 0.8
        }));

        // Main building windows
        for (let floor = 1; floor <= 8; floor++) {
            for (let col = 0; col < 4; col++) {
                // Front face
                const windowFront = new THREE.Mesh(
                    this.trackResource(new THREE.PlaneGeometry(1.8, 2.2)),
                    windowMaterial
                );
                windowFront.position.set(
                    (col - 1.5) * 3,
                    floor * 3,
                    5.01
                );
                group.add(windowFront);
                
                // Back face
                const windowBack = new THREE.Mesh(
                    this.trackResource(new THREE.PlaneGeometry(1.8, 2.2)),
                    windowMaterial
                );
                windowBack.position.set(
                    (col - 1.5) * 3,
                    floor * 3,
                    -5.01
                );
                windowBack.rotation.y = Math.PI;
                group.add(windowBack);
            }
        }

        // Side wing windows
        [-12, 12].forEach((x, wingIndex) => {
            const floors = wingIndex === 0 ? 6 : 7;
            for (let floor = 1; floor <= floors; floor++) {
                for (let side = 0; side < 2; side++) {
                    const window = new THREE.Mesh(
                        this.trackResource(new THREE.PlaneGeometry(1.5, 2)),
                        windowMaterial
                    );
                    window.position.set(
                        x,
                        floor * 2.5,
                        side === 0 ? 4.01 : -4.01
                    );
                    if (side === 1) window.rotation.y = Math.PI;
                    group.add(window);
                }
            }
        });
    }

    addRoofStructures(group) {
        // Main roof
        const mainRoof = new THREE.Mesh(
            this.trackResource(new THREE.BoxGeometry(17, 2, 12)),
            this.trackResource(new THREE.MeshLambertMaterial({ color: 0x8B4513 }))
        );
        mainRoof.position.y = 26;
        group.add(mainRoof);
        
        // Wing roofs
        const leftRoof = new THREE.Mesh(
            this.trackResource(new THREE.BoxGeometry(10, 2, 10)),
            this.trackResource(new THREE.MeshLambertMaterial({ color: 0x8B4513 }))
        );
        leftRoof.position.set(-12, 19, 0);
        group.add(leftRoof);
        
        const rightRoof = new THREE.Mesh(
            this.trackResource(new THREE.BoxGeometry(10, 2, 10)),
            this.trackResource(new THREE.MeshLambertMaterial({ color: 0x8B4513 }))
        );
        rightRoof.position.set(12, 21, 0);
        group.add(rightRoof);
    }

    addEntrance(group) {
        // Entrance canopy
        const canopy = new THREE.Mesh(
            this.trackResource(new THREE.BoxGeometry(8, 0.5, 4)),
            this.trackResource(new THREE.MeshLambertMaterial({ color: 0x666666 }))
        );
        canopy.position.set(0, 4, 7);
        group.add(canopy);
        
        // Entrance pillars
        [-3, 3].forEach(x => {
            const pillar = new THREE.Mesh(
                this.trackResource(new THREE.CylinderGeometry(0.3, 0.3, 4)),
                this.trackResource(new THREE.MeshLambertMaterial({ color: 0x888888 }))
            );
            pillar.position.set(x, 2, 7);
            group.add(pillar);
        });
        
        // Main entrance door
        const door = new THREE.Mesh(
            this.trackResource(new THREE.PlaneGeometry(3, 3.5)),
            this.trackResource(new THREE.MeshLambertMaterial({ color: 0x8B4513 }))
        );
        door.position.set(0, 1.75, 5.01);
        group.add(door);
    }

    updateModelInfo() {
        const modelStatus = document.getElementById('model-status');
        const modelPolygons = document.getElementById('model-polygons');
        const modelMaterials = document.getElementById('model-materials');
        
        if (modelStatus) {
            if (this.modelConfig.loaded) {
                modelStatus.textContent = this.modelConfig.usesFallback ? 'Fallback Model' : 'Custom Model';
                modelStatus.style.color = this.modelConfig.usesFallback ? 'var(--color-warning)' : 'var(--color-success)';
            } else {
                modelStatus.textContent = 'Loading...';
                modelStatus.style.color = 'var(--color-info)';
            }
        }
        if (modelPolygons) {
            modelPolygons.textContent = this.modelConfig.polygonCount.toLocaleString();
        }
        if (modelMaterials) {
            modelMaterials.textContent = this.modelConfig.materialCount;
        }
    }

    trackResource(resource) {
        if (resource instanceof THREE.Material) {
            this.materials.push(resource);
        } else if (resource instanceof THREE.BufferGeometry) {
            this.geometries.push(resource);
        }
        return resource;
    }

    async createCommunityEnvironment() {
        console.log('Creating realistic community environment...');
        
        try {
            // Ground
            await this.createGround();
            
            // Additional buildings around the main model
            await this.createSurroundingBuildings();
            
            // Infrastructure
            await this.createInfrastructure();
            
            // Landscaping
            await this.createLandscaping();
            
            console.log(`Created community environment`);
        } catch (error) {
            console.error('Error creating community environment:', error);
            // Don't throw error, continue with what we have
        }
    }

    async createGround() {
        const groundGeometry = this.trackResource(new THREE.PlaneGeometry(300, 300));
        const groundMaterial = this.trackResource(new THREE.MeshLambertMaterial({ 
            color: 0x4A7C59
        }));
        
        const ground = new THREE.Mesh(groundGeometry, groundMaterial);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = this.performanceLevel !== 'low';
        this.scene.add(ground);

        // Road network
        this.createRoadNetwork();
        
        // Parking areas
        this.createParkingAreas();
    }

    createRoadNetwork() {
        const roadMaterial = this.trackResource(new THREE.MeshLambertMaterial({ color: 0x404040 }));
        
        // Main roads
        const roads = [
            { size: [200, 8], position: [0, 0.01, 0], rotation: [0, 0, 0] },
            { size: [8, 200], position: [0, 0.01, 0], rotation: [0, 0, 0] },
            { size: [120, 6], position: [40, 0.01, 0], rotation: [0, 0, 0] },
            { size: [6, 120], position: [0, 0.01, 40], rotation: [0, 0, 0] }
        ];
        
        roads.forEach(roadConfig => {
            const road = new THREE.Mesh(
                this.trackResource(new THREE.PlaneGeometry(...roadConfig.size)),
                roadMaterial
            );
            road.position.set(...roadConfig.position);
            road.rotation.x = -Math.PI / 2;
            this.scene.add(road);
        });
    }

    createParkingAreas() {
        const parkingMaterial = this.trackResource(new THREE.MeshLambertMaterial({ color: 0x666666 }));
        
        const parkingAreas = [
            { position: [30, 0.005, 25], size: [20, 15] },
            { position: [-30, 0.005, -25], size: [20, 15] },
            { position: [25, 0.005, -30], size: [15, 20] }
        ];
        
        parkingAreas.forEach(area => {
            const parking = new THREE.Mesh(
                this.trackResource(new THREE.PlaneGeometry(...area.size)),
                parkingMaterial
            );
            parking.position.set(...area.position);
            parking.rotation.x = -Math.PI / 2;
            this.scene.add(parking);
        });
    }

    async createSurroundingBuildings() {
        const buildingConfigs = [
            { name: "North Tower", position: [40, 0, 40], height: 25, color: 0x50C878 },
            { name: "South Complex", position: [-40, 0, -30], height: 18, color: 0x9B59B6 },
            { name: "East Wing", position: [60, 0, -20], height: 15, color: 0xE67E22 },
            { name: "Community Center", position: [-35, 0, 35], height: 8, color: 0x3498DB },
            { name: "Shopping Mall", position: [20, 0, -60], height: 12, color: 0xC0392B }
        ];

        for (const config of buildingConfigs) {
            try {
                const building = this.createSurroundingBuilding(config);
                this.buildings.push(building);
                this.scene.add(building);
            } catch (error) {
                console.warn(`Failed to create building ${config.name}:`, error);
            }
        }
    }

    createSurroundingBuilding(config) {
        const group = new THREE.Group();
        group.name = config.name;
        group.userData = config;

        // Main building
        const geometry = this.trackResource(new THREE.BoxGeometry(
            8 + Math.random() * 4, 
            config.height, 
            6 + Math.random() * 3
        ));
        const material = this.trackResource(new THREE.MeshLambertMaterial({ 
            color: config.color
        }));
        
        const building = new THREE.Mesh(geometry, material);
        building.position.y = config.height / 2;
        building.castShadow = this.performanceLevel !== 'low';
        building.receiveShadow = this.performanceLevel !== 'low';
        group.add(building);

        // Simple windows
        this.addSimpleWindows(group, 8, config.height, 6);

        group.position.set(...config.position);
        return group;
    }

    addSimpleWindows(group, width, height, depth) {
        const windowMaterial = this.trackResource(new THREE.MeshBasicMaterial({ 
            color: this.isDayTime ? 0xFFFFDD : 0x4169E1,
            transparent: true,
            opacity: 0.7
        }));

        const floors = Math.max(1, Math.floor(height / 4));
        
        for (let floor = 1; floor <= Math.min(floors, 6); floor++) {
            const window = new THREE.Mesh(
                this.trackResource(new THREE.PlaneGeometry(1, 1.5)),
                windowMaterial
            );
            window.position.set(
                0,
                floor * 3,
                depth/2 + 0.01
            );
            group.add(window);
        }
    }

    async createInfrastructure() {
        // Street lights
        const lightPositions = [
            [-30, 0, -30], [30, 0, -30], [-30, 0, 30], [30, 0, 30],
            [0, 0, -50], [0, 0, 50], [-50, 0, 0], [50, 0, 0]
        ];

        lightPositions.forEach(pos => {
            const light = this.createStreetLight();
            light.position.set(...pos);
            this.scene.add(light);
        });
        
        // Traffic signs and utilities
        this.createUtilities();
    }

    createStreetLight() {
        const group = new THREE.Group();
        
        // Pole
        const pole = new THREE.Mesh(
            this.trackResource(new THREE.CylinderGeometry(0.1, 0.15, 8)),
            this.trackResource(new THREE.MeshLambertMaterial({ color: 0x444444 }))
        );
        pole.position.y = 4;
        group.add(pole);
        
        // Light
        const light = new THREE.Mesh(
            this.trackResource(new THREE.SphereGeometry(0.3, 8, 6)),
            this.trackResource(new THREE.MeshBasicMaterial({ 
                color: this.isDayTime ? 0xFFFFAA : 0xFFFFFF
            }))
        );
        light.position.y = 8;
        group.add(light);
        
        return group;
    }

    createUtilities() {
        // Simple utility boxes and signs
        const utilityPositions = [
            [15, 0, 15], [-15, 0, -15], [25, 0, -25], [-25, 0, 25]
        ];
        
        utilityPositions.forEach(pos => {
            const utility = new THREE.Mesh(
                this.trackResource(new THREE.BoxGeometry(1, 1.5, 1)),
                this.trackResource(new THREE.MeshLambertMaterial({ color: 0x888888 }))
            );
            utility.position.set(pos[0], 0.75, pos[2]);
            this.scene.add(utility);
        });
    }

    async createLandscaping() {
        // Trees in a more realistic distribution
        const treeCount = this.performanceLevel === 'low' ? 12 : 25;
        
        for (let i = 0; i < treeCount; i++) {
            const tree = this.createTree();
            
            // Distribute trees more naturally
            let x, z;
            do {
                x = (Math.random() - 0.5) * 180;
                z = (Math.random() - 0.5) * 180;
            } while (Math.abs(x) < 25 && Math.abs(z) < 25); // Avoid center area
            
            tree.position.set(x, 0, z);
            this.scene.add(tree);
        }
        
        // Flower beds and gardens
        this.createGardens();
    }

    createTree() {
        const group = new THREE.Group();
        
        const treeTypes = [
            { trunkColor: 0x8B4513, leafColor: 0x228B22, height: 4 + Math.random() * 3 },
            { trunkColor: 0x654321, leafColor: 0x32CD32, height: 3 + Math.random() * 2 },
            { trunkColor: 0x8B4513, leafColor: 0x006400, height: 5 + Math.random() * 2 }
        ];
        
        const treeType = treeTypes[Math.floor(Math.random() * treeTypes.length)];
        
        // Trunk
        const trunk = new THREE.Mesh(
            this.trackResource(new THREE.CylinderGeometry(0.2, 0.4, treeType.height)),
            this.trackResource(new THREE.MeshLambertMaterial({ color: treeType.trunkColor }))
        );
        trunk.position.y = treeType.height / 2;
        group.add(trunk);
        
        // Leaves
        const leaves = new THREE.Mesh(
            this.trackResource(new THREE.SphereGeometry(1.5 + Math.random() * 0.5, 8, 6)),
            this.trackResource(new THREE.MeshLambertMaterial({ color: treeType.leafColor }))
        );
        leaves.position.y = treeType.height + 1;
        group.add(leaves);
        
        return group;
    }

    createGardens() {
        const gardenPositions = [
            [20, 0, 20], [-20, 0, 20], [20, 0, -20], [-20, 0, -20]
        ];
        
        gardenPositions.forEach(pos => {
            // Garden bed
            const garden = new THREE.Mesh(
                this.trackResource(new THREE.CylinderGeometry(3, 3, 0.2)),
                this.trackResource(new THREE.MeshLambertMaterial({ color: 0x8B4513 }))
            );
            garden.position.set(pos[0], 0.1, pos[2]);
            this.scene.add(garden);
            
            // Flowers
            for (let i = 0; i < 8; i++) {
                const flower = new THREE.Mesh(
                    this.trackResource(new THREE.SphereGeometry(0.1, 6, 4)),
                    this.trackResource(new THREE.MeshBasicMaterial({ 
                        color: [0xFF69B4, 0xFF1493, 0xFFB6C1, 0xFFA500][Math.floor(Math.random() * 4)]
                    }))
                );
                flower.position.set(
                    pos[0] + (Math.random() - 0.5) * 4,
                    0.3,
                    pos[2] + (Math.random() - 0.5) * 4
                );
                this.scene.add(flower);
            }
        });
    }

    async setupLighting() {
        // Ambient light
        this.ambientLight = new THREE.AmbientLight(
            this.isDayTime ? 0x404040 : 0x1a1a2e,
            this.isDayTime ? 0.5 : 0.2
        );
        this.scene.add(this.ambientLight);

        // Directional light (sun/moon)
        this.sunLight = new THREE.DirectionalLight(
            this.isDayTime ? 0xFFFFFF : 0x4169E1,
            this.isDayTime ? 1.2 : 0.6
        );
        this.sunLight.position.set(80, 100, 50);
        
        if (this.performanceLevel !== 'low') {
            this.sunLight.castShadow = true;
            this.sunLight.shadow.mapSize.width = 2048;
            this.sunLight.shadow.mapSize.height = 2048;
            this.sunLight.shadow.camera.near = 1;
            this.sunLight.shadow.camera.far = 200;
            this.sunLight.shadow.camera.left = -100;
            this.sunLight.shadow.camera.right = 100;
            this.sunLight.shadow.camera.top = 100;
            this.sunLight.shadow.camera.bottom = -100;
        }
        
        this.scene.add(this.sunLight);
        console.log('Lighting setup completed');
    }

    async createAnimatedElements() {
        // Create animated elements for a living community
        await this.createAnimatedCars();
        await this.createAnimatedPeople();
        await this.createAnimatedPets();
        
        this.updateLiveCounter();
    }

    async createAnimatedCars() {
        const carCount = this.performanceLevel === 'low' ? 4 : 8;
        
        for (let i = 0; i < carCount; i++) {
            const car = this.createAnimatedCar();
            car.userData = {
                speed: 0.015 + Math.random() * 0.01,
                direction: Math.random() > 0.5 ? 1 : -1,
                path: i % 2 === 0 ? 'horizontal' : 'vertical',
                pauseTime: 0
            };
            
            // Starting positions on roads
            if (car.userData.path === 'horizontal') {
                car.position.set(-80 * car.userData.direction, 0.5, Math.random() * 10 - 5);
            } else {
                car.position.set(Math.random() * 10 - 5, 0.5, -80 * car.userData.direction);
                car.rotation.y = Math.PI / 2;
            }
            
            this.animatedElements.cars.push(car);
            this.scene.add(car);
        }
    }

    createAnimatedCar() {
        const group = new THREE.Group();
        
        const carColors = [0xFF4444, 0x4444FF, 0xFFFFFF, 0x44FF44, 0xFFFF44, 0xFF8800];
        const color = carColors[Math.floor(Math.random() * carColors.length)];
        
        // Car body
        const body = new THREE.Mesh(
            this.trackResource(new THREE.BoxGeometry(3.5, 1.4, 1.8)),
            this.trackResource(new THREE.MeshLambertMaterial({ color: color }))
        );
        body.position.y = 0.7;
        body.castShadow = this.performanceLevel !== 'low';
        group.add(body);
        
        // Windshield
        const windshield = new THREE.Mesh(
            this.trackResource(new THREE.BoxGeometry(3.2, 1, 1.6)),
            this.trackResource(new THREE.MeshBasicMaterial({ 
                color: 0x444444, 
                transparent: true, 
                opacity: 0.8 
            }))
        );
        windshield.position.set(0, 1.2, 0);
        group.add(windshield);
        
        // Wheels
        const wheelMaterial = this.trackResource(new THREE.MeshLambertMaterial({ color: 0x222222 }));
        const wheelPositions = [[-1.3, 0.3, -1], [1.3, 0.3, -1], [-1.3, 0.3, 1], [1.3, 0.3, 1]];
        
        wheelPositions.forEach(pos => {
            const wheel = new THREE.Mesh(
                this.trackResource(new THREE.CylinderGeometry(0.3, 0.3, 0.2)),
                wheelMaterial
            );
            wheel.position.set(...pos);
            wheel.rotation.z = Math.PI / 2;
            group.add(wheel);
        });
        
        return group;
    }

    async createAnimatedPeople() {
        const peopleCount = this.performanceLevel === 'low' ? 6 : 12;
        
        for (let i = 0; i < peopleCount; i++) {
            const person = this.createAnimatedPerson();
            person.userData = {
                walkSpeed: 0.006 + Math.random() * 0.004,
                direction: Math.random() * Math.PI * 2,
                pauseTime: 0,
                activity: ['walking', 'standing', 'sitting'][Math.floor(Math.random() * 3)]
            };
            
            // Place people in various locations
            const angle = Math.random() * Math.PI * 2;
            const radius = 20 + Math.random() * 40;
            person.position.set(
                Math.cos(angle) * radius,
                0,
                Math.sin(angle) * radius
            );
            
            this.animatedElements.people.push(person);
            this.scene.add(person);
        }
    }

    createAnimatedPerson() {
        const group = new THREE.Group();
        
        const clothingColors = [0xFF6B6B, 0x4ECDC4, 0x45B7D1, 0x96CEB4, 0xFF9F43, 0x6C5CE7];
        const color = clothingColors[Math.floor(Math.random() * clothingColors.length)];
        
        // Body
        const body = new THREE.Mesh(
            this.trackResource(new THREE.CylinderGeometry(0.2, 0.3, 1.6)),
            this.trackResource(new THREE.MeshLambertMaterial({ color: color }))
        );
        body.position.y = 0.8;
        group.add(body);
        
        // Head
        const head = new THREE.Mesh(
            this.trackResource(new THREE.SphereGeometry(0.25, 8, 6)),
            this.trackResource(new THREE.MeshLambertMaterial({ color: 0xFFDBB5 }))
        );
        head.position.y = 1.8;
        group.add(head);
        
        // Simple arms
        const armGeometry = this.trackResource(new THREE.CylinderGeometry(0.08, 0.08, 0.8));
        const armMaterial = this.trackResource(new THREE.MeshLambertMaterial({ color: 0xFFDBB5 }));
        
        [-0.4, 0.4].forEach(x => {
            const arm = new THREE.Mesh(armGeometry, armMaterial);
            arm.position.set(x, 1.2, 0);
            group.add(arm);
        });
        
        return group;
    }

    async createAnimatedPets() {
        const petCount = this.performanceLevel === 'low' ? 2 : 5;
        
        for (let i = 0; i < petCount; i++) {
            const pet = this.createAnimatedPet();
            pet.userData = {
                speed: 0.01 + Math.random() * 0.01,
                direction: Math.random() * Math.PI * 2,
                type: Math.random() > 0.6 ? 'cat' : 'dog'
            };
            
            // Place pets near buildings
            const angle = Math.random() * Math.PI * 2;
            const radius = 10 + Math.random() * 20;
            pet.position.set(
                Math.cos(angle) * radius,
                0,
                Math.sin(angle) * radius
            );
            
            this.animatedElements.pets.push(pet);
            this.scene.add(pet);
        }
    }

    createAnimatedPet() {
        const group = new THREE.Group();
        
        const petColors = [0x8B4513, 0x000000, 0xFFFFFF, 0xFF8C00, 0x708090];
        const color = petColors[Math.floor(Math.random() * petColors.length)];
        
        // Body
        const body = new THREE.Mesh(
            this.trackResource(new THREE.CylinderGeometry(0.15, 0.15, 0.6)),
            this.trackResource(new THREE.MeshLambertMaterial({ color: color }))
        );
        body.position.y = 0.2;
        body.rotation.z = Math.PI / 2;
        group.add(body);
        
        // Head
        const head = new THREE.Mesh(
            this.trackResource(new THREE.SphereGeometry(0.12, 8, 6)),
            this.trackResource(new THREE.MeshLambertMaterial({ color: color }))
        );
        head.position.set(0.3, 0.25, 0);
        group.add(head);
        
        // Tail
        const tail = new THREE.Mesh(
            this.trackResource(new THREE.CylinderGeometry(0.03, 0.05, 0.3)),
            this.trackResource(new THREE.MeshLambertMaterial({ color: color }))
        );
        tail.position.set(-0.3, 0.3, 0);
        tail.rotation.z = Math.PI / 4;
        group.add(tail);
        
        return group;
    }

    updateLiveCounter() {
        const carCount = document.getElementById('car-count');
        const peopleCount = document.getElementById('people-count');
        const petCount = document.getElementById('pet-count');
        
        if (carCount) carCount.textContent = this.animatedElements.cars.length;
        if (peopleCount) peopleCount.textContent = this.animatedElements.people.length;
        if (petCount) petCount.textContent = this.animatedElements.pets.length;
    }

    async setupEventListeners() {
        // Window resize
        window.addEventListener('resize', () => this.onWindowResize());
        
        // Navigation buttons
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const playPauseBtn = document.getElementById('play-pause-btn');
        
        if (prevBtn) prevBtn.addEventListener('click', () => this.previousSection());
        if (nextBtn) nextBtn.addEventListener('click', () => this.nextSection());
        if (playPauseBtn) playPauseBtn.addEventListener('click', () => this.toggleAutoTour());
        
        // Control panel
        const resetBtn = document.getElementById('reset-camera-btn');
        const dayNightBtn = document.getElementById('day-night-btn');
        const weatherBtn = document.getElementById('weather-btn');
        const wireframeBtn = document.getElementById('wireframe-btn');
        const helpBtn = document.getElementById('help-btn');
        
        if (resetBtn) resetBtn.addEventListener('click', () => this.resetCamera());
        if (dayNightBtn) dayNightBtn.addEventListener('click', () => this.toggleDayNight());
        if (weatherBtn) weatherBtn.addEventListener('click', () => this.cycleWeather());
        if (wireframeBtn) wireframeBtn.addEventListener('click', () => this.toggleWireframe());
        if (helpBtn) helpBtn.addEventListener('click', () => this.showHelp());
        
        // Modal controls
        const closeHelp = document.getElementById('close-help');
        if (closeHelp) closeHelp.addEventListener('click', () => this.hideHelp());
        
        // CTA buttons
        const getStartedBtn = document.getElementById('get-started-btn');
        const learnMoreBtn = document.getElementById('learn-more-btn');
        
        if (getStartedBtn) getStartedBtn.addEventListener('click', () => this.handleCTA('get-started'));
        if (learnMoreBtn) learnMoreBtn.addEventListener('click', () => this.handleCTA('learn-more'));
        
        // Panel toggles
        const toggleFeatures = document.getElementById('toggle-features');
        const toggleModelInfo = document.getElementById('toggle-model-info');
        
        if (toggleFeatures) {
            toggleFeatures.addEventListener('click', () => {
                const panel = document.querySelector('.features-panel');
                if (panel) panel.classList.toggle('collapsed');
            });
        }
        
        if (toggleModelInfo) {
            toggleModelInfo.addEventListener('click', () => {
                const panel = document.querySelector('.model-info-panel');
                if (panel) panel.classList.toggle('collapsed');
            });
        }
        
        console.log('Event listeners setup completed');
    }

    onWindowResize() {
        if (this.camera && this.renderer) {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        }
    }

    async startPresentation() {
        console.log('Starting presentation...');
        
        await this.goToSection(1);
        this.startAutoTour();
        this.animate();
        
        console.log('Presentation started successfully');
    }

    async goToSection(sectionNumber) {
        if (sectionNumber < 1 || sectionNumber > this.totalSections) return;
        
        console.log(`Going to section ${sectionNumber}`);
        
        this.currentSection = sectionNumber;
        const sectionData = this.sectionData[sectionNumber - 1];
        
        this.updateSectionUI(sectionData);
        
        const cameraPos = new THREE.Vector3(...sectionData.camera.position);
        const targetPos = new THREE.Vector3(...sectionData.camera.target);
        await this.animateCamera(cameraPos, targetPos, 2000);
        
        if (sectionNumber === this.totalSections) {
            setTimeout(() => this.showCTA(), 3000);
        }
    }

    updateSectionUI(sectionData) {
        const currentSection = document.querySelector('.current-section');
        const sectionTitle = document.getElementById('section-title');
        const sectionDescription = document.getElementById('section-description');
        
        if (currentSection) currentSection.textContent = this.currentSection;
        if (sectionTitle) sectionTitle.textContent = sectionData.name;
        if (sectionDescription) sectionDescription.textContent = sectionData.description;
        
        const progress = (this.currentSection / this.totalSections) * 100;
        const progressFill = document.querySelector('.progress-fill');
        if (progressFill) progressFill.style.width = `${progress}%`;
        
        const features = this.getSectionFeatures(sectionData);
        this.updateCurrentFeatures(features);
    }

    getSectionFeatures(sectionData) {
        const featureMap = {
            1: ["Custom 3D building model", "Premium visualization", "Realistic community layout", "Interactive exploration"],
            2: ["Digital access control", "Visitor management", "Security monitoring", "Emergency systems"],
            3: ["Online payments", "Transparent billing", "Financial tracking", "Multiple payment options"],
            4: ["Smart home integration", "IoT device control", "Energy management", "Remote monitoring"],
            5: ["Facility booking", "Event management", "Community calendar", "Recreation planning"],
            6: ["Resident communication", "Social networking", "Community forums", "Interest groups"],
            7: ["Staff coordination", "Service management", "Maintenance tracking", "Vendor relations"],
            8: ["Real-time notifications", "Privacy controls", "Communication preferences", "Alert systems"],
            9: ["Management dashboard", "Analytics tools", "Performance metrics", "Resource planning"],
            10: ["Modern technology", "Innovation focus", "Future-ready systems", "Continuous updates"],
            11: ["Complete integration", "Smart living ecosystem", "Community transformation", "Future of architecture"]
        };
        
        return featureMap[sectionData.id] || ["Advanced features", "Smart technology", "Modern design"];
    }

    updateCurrentFeatures(features) {
        const featuresList = document.getElementById('current-features');
        if (featuresList && features) {
            featuresList.innerHTML = '';
            features.forEach(feature => {
                const li = document.createElement('li');
                li.textContent = feature;
                featuresList.appendChild(li);
            });
        }
    }

    animateCamera(position, target, duration = 1000) {
        return new Promise((resolve) => {
            const startPos = this.camera.position.clone();
            const startTarget = this.controls ? this.controls.target.clone() : new THREE.Vector3(0, 0, 0);
            const startTime = Date.now();
            
            const animate = () => {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const eased = this.easeInOutCubic(progress);
                
                this.camera.position.lerpVectors(startPos, position, eased);
                
                if (this.controls) {
                    this.controls.target.lerpVectors(startTarget, target, eased);
                    this.controls.update();
                } else {
                    this.camera.lookAt(target);
                }
                
                if (progress < 1) {
                    requestAnimationFrame(animate);
                } else {
                    resolve();
                }
            };
            
            animate();
        });
    }

    easeInOutCubic(t) {
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    nextSection() {
        const next = this.currentSection < this.totalSections ? this.currentSection + 1 : 1;
        this.goToSection(next);
        this.pauseAutoTour();
    }

    previousSection() {
        const prev = this.currentSection > 1 ? this.currentSection - 1 : this.totalSections;
        this.goToSection(prev);
        this.pauseAutoTour();
    }

    startAutoTour() {
        if (this.autoTourTimer) return;
        
        this.isAutoTour = true;
        this.updateAutoTourUI();
        
        this.autoTourTimer = setInterval(() => {
            const next = this.currentSection < this.totalSections ? this.currentSection + 1 : 1;
            this.goToSection(next);
        }, this.sectionDuration);
        
        this.showToast('Auto tour started', 'success');
    }

    pauseAutoTour() {
        this.isAutoTour = false;
        if (this.autoTourTimer) {
            clearInterval(this.autoTourTimer);
            this.autoTourTimer = null;
        }
        this.updateAutoTourUI();
    }

    toggleAutoTour() {
        if (this.isAutoTour) {
            this.pauseAutoTour();
            this.showToast('Auto tour paused', 'info');
        } else {
            this.startAutoTour();
        }
    }

    updateAutoTourUI() {
        const btn = document.getElementById('play-pause-btn');
        const status = document.getElementById('tour-status');
        const indicator = document.querySelector('.status-indicator');
        
        if (btn) {
            const icon = btn.querySelector('i');
            if (icon) {
                icon.className = this.isAutoTour ? 'fas fa-pause' : 'fas fa-play';
            }
        }
        
        if (status) status.textContent = this.isAutoTour ? 'Active' : 'Paused';
        if (indicator) {
            if (this.isAutoTour) {
                indicator.classList.remove('paused');
            } else {
                indicator.classList.add('paused');
            }
        }
    }

    resetCamera() {
        const sectionData = this.sectionData[this.currentSection - 1];
        const cameraPos = new THREE.Vector3(...sectionData.camera.position);
        const targetPos = new THREE.Vector3(...sectionData.camera.target);
        this.animateCamera(cameraPos, targetPos, 1000);
        
        this.showToast('Camera reset', 'info');
    }

    toggleDayNight() {
        this.isDayTime = !this.isDayTime;
        
        // Update scene colors
        const bgColor = this.isDayTime ? 0x87CEEB : 0x1a1a2e;
        this.scene.background.setHex(bgColor);
        this.scene.fog.color.setHex(bgColor);
        
        // Update lighting
        if (this.ambientLight) {
            this.ambientLight.intensity = this.isDayTime ? 0.5 : 0.2;
        }
        if (this.sunLight) {
            this.sunLight.color.setHex(this.isDayTime ? 0xFFFFFF : 0x4169E1);
            this.sunLight.intensity = this.isDayTime ? 1.2 : 0.6;
        }
        
        // Update UI
        const btn = document.getElementById('day-night-btn');
        if (btn) {
            const icon = btn.querySelector('i');
            if (icon) {
                icon.className = this.isDayTime ? 'fas fa-sun' : 'fas fa-moon';
            }
        }
        
        this.updateWeatherUI();
        this.showToast(`Switched to ${this.isDayTime ? 'day' : 'night'} mode`, 'info');
    }

    cycleWeather() {
        const weathers = ['clear', 'cloudy', 'rain'];
        const currentIndex = weathers.indexOf(this.currentWeather);
        this.currentWeather = weathers[(currentIndex + 1) % weathers.length];
        
        this.updateWeatherUI();
        this.showToast(`Weather changed to ${this.currentWeather}`, 'info');
    }

    toggleWireframe() {
        this.isWireframe = !this.isWireframe;
        
        // Toggle wireframe on custom model
        if (this.customModel) {
            this.customModel.traverse((child) => {
                if (child.isMesh && child.material) {
                    if (Array.isArray(child.material)) {
                        child.material.forEach(mat => {
                            mat.wireframe = this.isWireframe;
                        });
                    } else {
                        child.material.wireframe = this.isWireframe;
                    }
                }
            });
        }
        
        // Update button state
        const btn = document.getElementById('wireframe-btn');
        if (btn) {
            if (this.isWireframe) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        }
        
        this.showToast(`Wireframe mode ${this.isWireframe ? 'enabled' : 'disabled'}`, 'info');
    }

    updateWeatherUI() {
        const weatherIcon = document.querySelector('.weather-icon i');
        const weatherCondition = document.querySelector('.weather-condition');
        
        if (weatherIcon && weatherCondition) {
            const iconMap = {
                clear: this.isDayTime ? 'fa-sun' : 'fa-moon',
                cloudy: 'fa-cloud',
                rain: 'fa-cloud-rain'
            };
            
            const conditionMap = {
                clear: this.isDayTime ? 'Clear Sky' : 'Clear Night',
                cloudy: 'Cloudy',
                rain: 'Rainy'
            };
            
            weatherIcon.className = `fas ${iconMap[this.currentWeather]}`;
            weatherCondition.textContent = conditionMap[this.currentWeather];
        }
    }

    showHelp() {
        const modal = document.getElementById('help-modal');
        if (modal) {
            modal.classList.remove('hidden');
            this.pauseAutoTour();
        }
    }

    hideHelp() {
        const modal = document.getElementById('help-modal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    showCTA() {
        const cta = document.getElementById('cta-section');
        if (cta) {
            cta.classList.remove('hidden');
        }
        this.pauseAutoTour();
    }

    hideCTA() {
        const cta = document.getElementById('cta-section');
        if (cta) {
            cta.classList.add('hidden');
        }
    }

    handleCTA(action) {
        console.log(`CTA action: ${action}`);
        this.showToast('Thank you for exploring your custom 3D building model!', 'success');
        this.hideCTA();
        
        setTimeout(() => {
            this.goToSection(1);
            this.startAutoTour();
        }, 3000);
    }

    showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;
        
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        
        container.appendChild(toast);
        
        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 4000);
    }

    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
        }
        this.isLoading = false;
        
        const modelStatus = this.modelConfig.loaded ? 
            (this.modelConfig.usesFallback ? 'Premium fallback building model loaded!' : 'Custom GLB model loaded successfully!') : 
            'Building model ready!';
        this.showToast(modelStatus, 'success');
    }

    updateAnimations() {
        const deltaTime = this.clock.getDelta();
        const time = this.clock.getElapsedTime();
        
        // Update car animations
        this.animatedElements.cars.forEach(car => {
            if (car.userData.pauseTime > 0) {
                car.userData.pauseTime -= deltaTime;
                return;
            }
            
            if (car.userData.path === 'horizontal') {
                car.position.x += car.userData.speed * car.userData.direction * 60 * deltaTime;
                if (Math.abs(car.position.x) > 100) {
                    car.userData.direction *= -1;
                    car.rotation.y = car.userData.direction > 0 ? 0 : Math.PI;
                    car.userData.pauseTime = Math.random() * 2; // Random pause
                }
            } else {
                car.position.z += car.userData.speed * car.userData.direction * 60 * deltaTime;
                if (Math.abs(car.position.z) > 100) {
                    car.userData.direction *= -1;
                    car.rotation.y = car.userData.direction > 0 ? Math.PI / 2 : -Math.PI / 2;
                    car.userData.pauseTime = Math.random() * 2;
                }
            }
        });
        
        // Update people animations
        this.animatedElements.people.forEach(person => {
            if (person.userData.activity === 'walking') {
                person.position.x += Math.cos(person.userData.direction) * person.userData.walkSpeed * 60 * deltaTime;
                person.position.z += Math.sin(person.userData.direction) * person.userData.walkSpeed * 60 * deltaTime;
                person.rotation.y = person.userData.direction;
                
                // Change direction occasionally
                if (Math.random() < 0.002) {
                    person.userData.direction += (Math.random() - 0.5) * Math.PI / 2;
                }
            } else if (person.userData.activity === 'standing') {
                // Gentle swaying
                person.rotation.y = Math.sin(time + person.position.x) * 0.1;
            }
            
            // Keep within bounds
            if (person.position.length() > 60) {
                person.userData.direction = Math.atan2(-person.position.z, -person.position.x);
            }
            
            // Occasionally change activity
            if (Math.random() < 0.0005) {
                person.userData.activity = ['walking', 'standing'][Math.floor(Math.random() * 2)];
            }
        });
        
        // Update pet animations
        this.animatedElements.pets.forEach(pet => {
            pet.position.x += Math.cos(pet.userData.direction) * pet.userData.speed * 60 * deltaTime;
            pet.position.z += Math.sin(pet.userData.direction) * pet.userData.speed * 60 * deltaTime;
            pet.rotation.y = pet.userData.direction;
            
            // More erratic movement for pets
            if (Math.random() < 0.01) {
                pet.userData.direction += (Math.random() - 0.5) * Math.PI;
            }
            
            // Keep within bounds
            if (pet.position.length() > 50) {
                pet.userData.direction = Math.atan2(-pet.position.z, -pet.position.x);
            }
        });
    }

    animate() {
        this.animationId = requestAnimationFrame(() => this.animate());
        
        if (this.isLoading) return;
        
        try {
            // Update animations
            this.updateAnimations();
            
            // Update controls
            if (this.controls) {
                this.controls.update();
            }
            
            // Render scene
            if (this.renderer && this.scene && this.camera) {
                this.renderer.render(this.scene, this.camera);
            }
        } catch (error) {
            console.error('Render error:', error);
        }
    }

    dispose() {
        // Stop animation
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        
        // Clear timers
        if (this.autoTourTimer) {
            clearInterval(this.autoTourTimer);
        }
        
        // Dispose resources
        this.geometries.forEach(geometry => {
            if (geometry.dispose) geometry.dispose();
        });
        
        this.materials.forEach(material => {
            if (material.dispose) material.dispose();
        });
        
        console.log('Resources disposed');
    }
}

// Initialize the application with better error handling
function initializeApp() {
    try {
        if (typeof THREE === 'undefined') {
            throw new Error('Three.js library not loaded');
        }

        console.log('Three.js loaded, initializing custom model application...');
        window.premium3DCommunity = new Premium3DCommunityWithCustomModel();
    } catch (error) {
        console.error('Failed to initialize application:', error);
        
        // Show a simple fallback message instead of blocking error dialog
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            const loadingText = loadingScreen.querySelector('.loading-text');
            if (loadingText) {
                loadingText.textContent = 'Initializing with basic 3D models...';
            }
        }
        
        // Try to create a basic version
        setTimeout(() => {
            try {
                window.premium3DCommunity = new Premium3DCommunityWithCustomModel();
            } catch (secondError) {
                console.error('Fallback initialization also failed:', secondError);
                if (loadingScreen) {
                    loadingScreen.classList.add('hidden');
                }
            }
        }, 1000);
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(initializeApp, 500);
    });
} else {
    setTimeout(initializeApp, 500);
}

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (window.premium3DCommunity) {
        if (document.hidden) {
            window.premium3DCommunity.pauseAutoTour();
        }
    }
});

// Handle cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (window.premium3DCommunity && window.premium3DCommunity.dispose) {
        window.premium3DCommunity.dispose();
    }
});