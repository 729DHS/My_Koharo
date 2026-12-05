---
title: "About"
coverTitle: "About Me"
date: 2025-01-03 01:01:33
description: "About 729DHS — undergraduate student in Measurement & Control Technology and Instrumentation at Hebei University of Technology, working on embedded systems, robotics, engineering simulation and scientific computing. Reach me by email or GitHub."
---

## Hello, I am 729DHS

Undergraduate student in Measurement & Control Technology and Instrumentation at **Hebei University of Technology**.

My main interests are **embedded systems, robotics and engineering simulation**, and I keep improving my toolchain for scientific computing and engineering development.

---

## Basic Information

- **Email**: guo_114@outlook.com
- **GitHub**: [github.com/729DHS](https://github.com/729DHS)
- **Website**: [729dhs.site](https://www.729dhs.site/)

---

## Education

**Hebei University of Technology** · B.Eng. in Measurement & Control Technology and Instrumentation

**Core coursework**: Embedded Systems | Analog/Digital Circuits | Control Engineering | Precision Mechanical Design | PLC | Error Analysis

**Minor**: Digital Twins for Complex Equipment (Digital Signal Processing | Machine Vision | 3D Modeling)

**Computer science**: Data Structures and Algorithms | Operating Systems | Computer Organization | Linux Kernel Design

---

## Core Skills

**Embedded system development**
Proficient in C/C++, familiar with ARM assembly; solid fundamentals in data structures and algorithms; experienced in modular design and code architecture

**Linux embedded systems**
Familiar with Linux system architecture and debugging tools; knows device trees and the U-Boot boot flow

**MCU and RTOS**
STM32 development experience; task scheduling with FreeRTOS / RT-Thread and their 32-bit MCU ports; peripheral drivers for SPI / I2C / UART / CAN

**Hardware design**
Comfortable with Altium Designer and Cadence Allegro for PCB design; able to draw schematics, lay out multi-layer PCBs, and analyze signal integrity and simulation

**Embedded platform deployment and debugging**
Debugging on RV1103 / i.MX6ULL; proficient with GCC cross-compilation, Makefile, Git, GDB, Bootloader and device tree configuration

**Mechanical design**
Skilled in SolidWorks, UG and CAD; familiar with common mechanical design rules and standards

**Simulation and analysis**
Proficient in ANSYS, SolidWorks and UG for structural mechanics and motion simulation

**Electrical control and PLC**
Familiar with Siemens / Mitsubishi PLC, mechatronics and electrical control principles; hands-on debugging experience with an intelligent vision-based palletizing robot

**Other**
Familiar with Python, Matplotlib and R

---

## Projects and Practice

### Rapeseed Cleaning and Packing Machine
**2026.02 -- present**

- Vegetable processing track of a mechanical innovation contest: de-rooting and yellow-leaf removal of rapeseed, plus packing
- Owned the embedded control and electrical architecture of the machine: dual RV1103 plus an STM32F4 vision terminal in a coordinated control system
- Designed a six-channel stepper motor driver board with synchronized multi-motor control, rated above 15 A per channel
- Built a FreeRTOS multi-task framework controlling 15 stepper motors, 6 cylinders and 4 serial ports at once
- Developed an embedded AI vision terminal on the RV1103 for bad-leaf detection, combining OpenCV-Mobile with RKNN YOLOv5
- Designed the packing mechanism, using cylinders and an iris cutter for automatic packing

### Three-DOF Parallel Delta Robot
**2025.07 -- 2026.02**

- Implemented motion control for a 3-DOF Delta robot on STM32F407 with the RT-Thread real-time operating system
- Optimized the interpolation algorithm for smooth end-effector trajectories
- Built a digital-twin platform with Python + Webots + ROS2 for motion visualization and simulation validation
- Owned the mechanical structure design, using a self-supporting three-boom architecture refined through kinematics analysis and finite-element simulation
- Modeled and assembled the robot in SolidWorks, then completed static and modal analysis in ANSYS
- Developed kinematics modeling, simulation and control algorithms in MATLAB

### Structural Design and Optimization of an Autonomous-Navigation Quadrotor
**2025.03 -- 2025.04**

- RDK track of an embedded chip and system design contest: autonomous path planning and navigation, SLAM mapping, thermal-imaging person search
- Analyzed flight vibration characteristics with PX4 data and optimized loose-screw vibration
- Designed and optimized the airframe and propeller-guard design, using a double-layer carbon-fiber structure for low weight and high strength
- Applied SolidWorks modeling and ANSYS simulation for topology optimization to raise structural strength
- Verified the optimized aerodynamic performance with Fluent simulation

### Intelligent Vision Palletizing Robot
**2025.07 -- present**

- Digital-twin course project: a Hikvision camera with a three-axis Cartesian arm that detects objects and stacks them on pallets
- Designed the mechanical structure in UG with motion simulation, achieving real-time data feedback and two-way communication
- Implemented visual target detection and image processing with MVD

### Serial-Mechanism Wheel-Legged Chassis
**2025.09 -- 2026.01**

- Built a wheel-leg robot control system on STM32F407 with C++23 and FreeRTOS
- Achieved 1 kHz lock-free concurrency with an ISR lock-free queue and double buffering, keeping scheduling jitter under 10 μs
- Implemented VMC + LQR series leg control with DSP optimization to cut control task execution time
- Designed a coaxial dual-FOC-motor mechanical architecture for the two wheel-leg legs
