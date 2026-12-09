# CUDA RL Path-tracer

> A Monte Carlo path tracer for CPU (OpenMP) and GPU (CUDA) where rays learn a Q-table over 8 octant directions per bounce to find better indirect lighting paths.

- Author: Palash Bansal (https://repalash.com/about)
- Published: 2018-05-07
- Tags: cuda, pathtracer, research, rl, ml, ai
- Canonical: https://repalash.com/blog/rl-pathtracer

---

Reinforcement Learning based Path Tracer in CUDA (Research Project)

Github https://github.com/repalash/CUDAPathTracerRL

Monte Carlo based path tracer with both CPU(with openMP) and GPU support(with CUDA).

CUDA based renderer optionally uses Reinforcement Learning (**based on ideas from NVIDIA paper**: [Learning Light Transport the reinforced way](https://arxiv.org/abs/1701.07403)).

RL assumes that every ray has 8 actions available to choose from in each bounce(based on the 8 octants). So a QTable is built upon that and the most optimum path is chosen. With time, the rays learn the best path to take to reach the light source. Since this is online Reinforcement Learning, there is no training period and the values converge pretty fast.

## Renders

![Render 1](https://raw.githubusercontent.com/repalash/CUDAPathTracerRL/master/images/image_2.PNG)
![Render 1](https://raw.githubusercontent.com/repalash/CUDAPathTracerRL/master/images/image_1.PNG)
![Render 1](https://raw.githubusercontent.com/repalash/CUDAPathTracerRL/master/images/image_4.PNG)
![Render 1](https://raw.githubusercontent.com/repalash/CUDAPathTracerRL/master/images/image_3.PNG)

## CPU vs GPU comparision(no RL)

![CPU vs GPU](https://raw.githubusercontent.com/repalash/CUDAPathTracerRL/master/images/slide_2.jpg)

## Path tracing with Reinforcement learning on GPU

![RL vs GPU](https://raw.githubusercontent.com/repalash/CUDAPathTracerRL/master/images/slide_3.jpg)
![RL vs GPU working](https://raw.githubusercontent.com/repalash/CUDAPathTracerRL/master/images/slide_4.jpg)

We can see here that in the same time, the rays were able to find a better path for indirect lighting, hence better illumination.

### More comparisions
![RL vs GPU](https://raw.githubusercontent.com/repalash/CUDAPathTracerRL/master/images/slide_5.jpg)
![RL vs GPU](https://raw.githubusercontent.com/repalash/CUDAPathTracerRL/master/images/slide_6.jpg)
![RL vs GPU](https://raw.githubusercontent.com/repalash/CUDAPathTracerRL/master/images/slide_7.jpg)

## Issues with RL based lighting
![RL issues](https://raw.githubusercontent.com/repalash/CUDAPathTracerRL/master/images/slide_1.jpg)
