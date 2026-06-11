================================================================================
COMPONENT: Avatar with Icon
ID: 15097:31711
Type: COMPONENT
================================================================================

```yaml
id: '15097:31711'
name: Avatar with Icon
type: COMPONENT
size:
  width: 80
  height: 80
position:
  x: 1330
  'y': 4030
autoLayout:
  direction: VERTICAL
  spacing: 8
  primaryAxisAlignItems: MIN
  counterAxisAlignItems: CENTER
  primaryAxisSizingMode: AUTO
  counterAxisSizingMode: AUTO
  layoutSizingHorizontal: HUG
  layoutSizingVertical: HUG
layoutSizingHorizontal: HUG
layoutSizingVertical: HUG
children:
  - id: '15097:31706'
    name: Avatar Form
    type: INSTANCE
    size:
      width: 80
      height: 80
    cornerRadius: 999999
    autoLayout:
      direction: HORIZONTAL
      spacing: 0
      primaryAxisAlignItems: CENTER
      counterAxisAlignItems: CENTER
      primaryAxisSizingMode: FIXED
      counterAxisSizingMode: FIXED
      layoutSizingHorizontal: FIXED
      layoutSizingVertical: FIXED
    layoutSizingHorizontal: FIXED
    layoutSizingVertical: FIXED
    overrides:
      - property: Form
        value: Circle
        type: VARIANT
    children:
      - id: I15097:31706;14499:212
        name: Image Slot
        type: SLOT
        size:
          width: 80
          height: 80
        cornerRadius: 99999
        autoLayout:
          direction: HORIZONTAL
          spacing: 0
          primaryAxisAlignItems: MIN
          counterAxisAlignItems: MIN
          primaryAxisSizingMode: AUTO
          counterAxisSizingMode: FIXED
          layoutSizingHorizontal: FIXED
          layoutSizingVertical: FIXED
        layoutSizingHorizontal: FIXED
        layoutSizingVertical: FIXED
        styleRefs:
          fills:
            - fill-I15097-31706-14499-212
        children:
          - id: I15097:31706;14499:212;15097:31705
            name: Image
            type: INSTANCE
            size:
              width: 74
              height: 74
            position:
              x: 3
              'y': 2.999999523162842
            autoLayout:
              direction: HORIZONTAL
              spacing: 0
              primaryAxisAlignItems: MIN
              counterAxisAlignItems: MIN
              primaryAxisSizingMode: FIXED
              counterAxisSizingMode: FIXED
              layoutSizingHorizontal: FIXED
              layoutSizingVertical: FIXED
            layoutSizingHorizontal: FIXED
            layoutSizingVertical: FIXED
            styleRefs:
              fills:
                - fill-I15097-31706-14499-212-15097-31705
                - fill-I15097-31706-14499-212-15097-31705
      - id: I15097:31706;14499:214
        name: Outline
        type: VECTOR
        size:
          width: 80
          height: 80
        layoutSizingHorizontal: FIXED
        layoutSizingVertical: FIXED
        styleRefs:
          fills:
            - fill-I15097-31706-14499-214
  - id: '15097:31689'
    name: Close
    type: FRAME
    size:
      width: 32
      height: 32
    position:
      x: 48
      'y': 48
    cornerRadius: 100
    autoLayout:
      direction: HORIZONTAL
      spacing: 10
      primaryAxisAlignItems: MIN
      counterAxisAlignItems: CENTER
      padding:
        top: 4
        right: 4
        bottom: 4
        left: 4
      primaryAxisSizingMode: FIXED
      counterAxisSizingMode: FIXED
      layoutSizingHorizontal: FIXED
      layoutSizingVertical: FIXED
    layoutSizingHorizontal: FIXED
    layoutSizingVertical: FIXED
    layoutPositioning: ABSOLUTE
    styleRefs:
      fills:
        - fill-15097-31689
    children:
      - id: '15097:31690'
        name: icon_camera-02_outline
        type: INSTANCE
        size:
          width: 19
          height: 19
        position:
          x: 6.400000095367432
          'y': 6.399999618530273
        cornerRadius: 20
        autoLayout:
          direction: HORIZONTAL
          spacing: 0
          primaryAxisAlignItems: MIN
          counterAxisAlignItems: MIN
          primaryAxisSizingMode: AUTO
          counterAxisSizingMode: FIXED
          layoutSizingHorizontal: FIXED
          layoutSizingVertical: FIXED
        layoutSizingHorizontal: FIXED
        layoutSizingVertical: FIXED
        styleRefs:
          fills:
            - fill-15097-31690
        children:
          - id: I15097:31690;15152:11610
            name: Icon
            type: VECTOR
            size:
              width: 16
              height: 15
            position:
              x: 1.600000023841858
              'y': 1.600000023841858
            layoutSizingHorizontal: FIXED
            layoutSizingVertical: FIXED
            styleRefs:
              fills:
                - fill-I15097-31690-15152-11610

```

---
## Style Definitions

### Solid Fills (6)

| ID | Name | Type | Color | Token | Opacity | Blend Mode |
|---|---|---|---|---|---|---|
| fill-15097-31689 | Close | SOLID | #ffffff | Colors/Neutral/0 | 1.00 | NORMAL |
| fill-I15097-31706-14499-214 | Outline | SOLID | #ffffff | Colors/Background/bg-primary | 1.00 | NORMAL |
| fill-I15097-31706-14499-212 | Image Slot | SOLID | #eaecf5 | Colors/Background/bg-tertiary | 1.00 | NORMAL |
| fill-I15097-31706-14499-212-15097-31705 | Image | SOLID | #e0e0e0 | Component colors/Components/Avatars/avatar-styles-bg-neutral | 1.00 | NORMAL |
| fill-15097-31690 | icon_camera-02_outline | SOLID | #ffffff | - | 1.00 | NORMAL |
| fill-I15097-31690-15152-11610 | Icon | SOLID | #101323 | Colors/Foreground/fg-primary | 1.00 | NORMAL |

### Effects (1)

| ID | Name | Effect Type | Color | Blur | Offset |
|---|---|---|---|---|---|
| effect-15097-31689 | Close | DROP_SHADOW | #0a0d121a | 6 | (0, 4) |


---
## Icons (3)
- ic_image_i15097_31706_14499_212_15097_31705 (74x74) - Direct
- ic_outline_i15097_31706_14499_214 (80x80) - Direct
- ic_icon_camera_02_outline_15097_31690 (19.200000762939453x19.200000762939453) - Direct
