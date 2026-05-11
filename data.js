var APP_DATA = {
  "scenes": [
    {
      "id": "0-entry",
      "name": "ENTRY",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.18011442573939718,
          "pitch": 0.8920290202146717,
          "rotation": 5.497787143782138,
          "target": "1-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-living",
      "name": "LIVING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.7421836020645998,
          "pitch": 0.3280990971564641,
          "rotation": 0,
          "target": "2-dining--1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-dining--1",
      "name": "DINING  1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.019478227360977485,
        "pitch": 0.0016439670453820554,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -1.234923193240082,
          "pitch": 0.47365550410904156,
          "rotation": 0.7853981633974483,
          "target": "1-living"
        },
        {
          "yaw": 0.058411567876374804,
          "pitch": 0.7939887137683801,
          "rotation": 3.141592653589793,
          "target": "3-dining-2"
        },
        {
          "yaw": 3.1411415169362913,
          "pitch": 1.101262228332267,
          "rotation": 4.71238898038469,
          "target": "4-wash-area"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-dining-2",
      "name": "DINING 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.9448119635538177,
          "pitch": 0.46516624334247325,
          "rotation": 1.5707963267948966,
          "target": "2-dining--1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-wash-area",
      "name": "WASH AREA",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 3.0359477793843386,
          "pitch": 0.9633519962290062,
          "rotation": 0,
          "target": "2-dining--1"
        },
        {
          "yaw": 1.7923140636238317,
          "pitch": 0.40856391086114385,
          "rotation": 0.7853981633974483,
          "target": "1-living"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "NIZAM HALL",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
