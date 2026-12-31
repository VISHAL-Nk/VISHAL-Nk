<img src="./assets/header.svg" width="100%" alt="Vishal R Naik · Software engineering, systems and full-stack development">

<p align="center">
  <a href="https://vishal-nk-personal-portfolio.vercel.app/"><img alt="Portfolio" src="https://img.shields.io/badge/Portfolio-7dcfff?style=for-the-badge&amp;logo=vercel&amp;logoColor=101324"></a>
  <a href="https://www.linkedin.com/in/vishn1005"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-7aa2f7?style=for-the-badge"></a>
  <a href="mailto:vishalnaik9239@gmail.com"><img alt="Email" src="https://img.shields.io/badge/Email-bb9af7?style=for-the-badge&amp;logo=gmail&amp;logoColor=101324"></a>
</p>

<p align="center">
  <img src="https://komarev.com/ghpvc/?username=VISHAL-Nk&amp;label=Profile%20Views&amp;color=blueviolet&amp;style=for-the-badge" alt="Profile Views" />
</p>

I'm a final-year CS student at **KLE Technological University, Hubballi**. I build web apps in TypeScript and write C++ when I want to get closer to the OS.

## Projects

### 🛒 [Deligo](https://github.com/VISHAL-Nk/deligo) — Multi-vendor marketplace

I built Deligo to handle both sides of a marketplace, from helping shoppers find a product to helping sellers decide when to restock. [Try Deligo ↗](https://deligo.live)

- **Product discovery** — Shoppers can search across stores with Meilisearch, filter by availability and ask the chat assistant about products, orders or returns.
- **Order tracking** — The cart checks stock as items change. Customers can track their orders in real time and confirm delivery with a one-time code.
- **Inventory forecasting** — A Python service uses XGBoost to forecast 14 days of demand for each product. The seller dashboard flags expected shortages and shows how many units the seller may need to restock.

If the forecasting service goes offline, the Next.js API estimates demand from recent MongoDB orders so sellers still get stock alerts.

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat&logo=nextdotjs&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-168344?style=flat&logo=mongodb&logoColor=white) ![Meilisearch](https://img.shields.io/badge/Meilisearch-D63384?style=flat&logo=meilisearch&logoColor=white)

### ⚡ [Titan](https://github.com/VISHAL-Nk/Titan) — C++ HTTP server

I built Titan from scratch in C++17 to see how a Linux server handles hundreds of simultaneous connections, from the first byte of a request to the last byte of a file.

- **Connection handling** — `epoll` tells Titan which sockets are ready. A fixed pool of workers handles requests without creating a thread for every connection.
- **HTTP parsing** — A state machine reads requests byte by byte. It uses `std::string_view` to reference fields in the original buffer without copying them.
- **Static files** — Titan keeps frequently requested small files in an LRU cache. For large files, `sendfile` transfers data directly from the file to the socket.

In a 10-second localhost benchmark with 200 connections, Titan served **77,770 requests per second** with **0.94 ms average latency**.

![C++17](https://img.shields.io/badge/C%2B%2B17-00599C?style=flat&logo=cplusplus&logoColor=white) ![Linux](https://img.shields.io/badge/Linux-333333?style=flat&logo=linux&logoColor=white) ![CMake](https://img.shields.io/badge/CMake-064F8C?style=flat&logo=cmake&logoColor=white)

### 📡 [5G Interface Monitoring](https://github.com/VISHAL-Nk/MCP-Based-Intelligent-Interface-Monitoring-and-Failure-Detection-in-5G-Wireless-Networks) — Failure detection

A phone can register on a 5G network and still have no data service. I built this monitoring system to trace the connection and find where the traffic stops.

- **Network setup** — Open5GS runs the 5G core on Kubernetes. UERANSIM simulates phones and a base station so I can reproduce connection failures.
- **Failure testing** — I can introduce delay and packet loss on the data path, then compare the symptoms with a failure during device registration.
- **Diagnosis** — The MCP server combines Prometheus metrics, Fluent Bit logs and packet captures from TShark. The dashboard shows which interface is affected and suggests a recovery step.

In one test, I add **200 ms of delay and 20% packet loss** between the base station and the core, then check whether traffic returns to normal after clearing the fault.

![Python](https://img.shields.io/badge/Python-3776AB?style=flat&logo=python&logoColor=white) ![Kubernetes](https://img.shields.io/badge/Kubernetes-326CE5?style=flat&logo=kubernetes&logoColor=white) ![Prometheus](https://img.shields.io/badge/Prometheus-E6522C?style=flat&logo=prometheus&logoColor=white) ![Wireshark](https://img.shields.io/badge/Wireshark-1679A7?style=flat&logo=wireshark&logoColor=white)

## Tech stack

**Languages**

![C++](https://img.shields.io/badge/C%2B%2B-00599C?style=for-the-badge&logo=cplusplus&logoColor=white) &nbsp; ![C](https://img.shields.io/badge/C-A8B9CC?style=for-the-badge&logo=c&logoColor=black) &nbsp; ![Java](https://img.shields.io/badge/Java-B54712?style=for-the-badge&logo=openjdk&logoColor=white) &nbsp; ![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white) &nbsp; ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white) &nbsp; ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

**Frameworks & libraries**

![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black) &nbsp; ![Next.js](https://img.shields.io/badge/Next.js-343B50?style=for-the-badge&logo=nextdotjs&logoColor=white) &nbsp; ![Node.js](https://img.shields.io/badge/Node.js-367939?style=for-the-badge&logo=nodedotjs&logoColor=white) &nbsp; ![Spring](https://img.shields.io/badge/Spring-467B22?style=for-the-badge&logo=spring&logoColor=white) &nbsp; ![FastAPI](https://img.shields.io/badge/FastAPI-00796B?style=for-the-badge&logo=fastapi&logoColor=white) &nbsp; ![PyTorch](https://img.shields.io/badge/PyTorch-B83920?style=for-the-badge&logo=pytorch&logoColor=white)

**Databases & tools**

![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169A1?style=for-the-badge&logo=postgresql&logoColor=white) &nbsp; ![MySQL](https://img.shields.io/badge/MySQL-00618A?style=for-the-badge&logo=mysql&logoColor=white) &nbsp; ![MongoDB](https://img.shields.io/badge/MongoDB-137C45?style=for-the-badge&logo=mongodb&logoColor=white) &nbsp; ![Linux](https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black) &nbsp; ![Docker](https://img.shields.io/badge/Docker-086BC1?style=for-the-badge&logo=docker&logoColor=white) &nbsp; ![Git](https://img.shields.io/badge/Git-C63D26?style=for-the-badge&logo=git&logoColor=white)

## Contest ratings

<img src="./assets/contest-ratings.svg" width="100%" alt="Current LeetCode, Codeforces and CodeChef ratings">

<p align="center">
  <a href="https://leetcode.com/u/vishal-nk/"><img alt="LeetCode" src="https://img.shields.io/badge/LeetCode-ffbb54?style=for-the-badge&amp;logo=leetcode&amp;logoColor=101324"></a> &nbsp;
  <a href="https://codeforces.com/profile/vishal-nk"><img alt="Codeforces" src="https://img.shields.io/badge/Codeforces-82caff?style=for-the-badge&amp;logo=codeforces&amp;logoColor=101324"></a> &nbsp;
  <a href="https://www.codechef.com/users/vishal_naik"><img alt="CodeChef" src="https://img.shields.io/badge/CodeChef-dfb99c?style=for-the-badge&amp;logo=codechef&amp;logoColor=101324"></a>
</p>

## GitHub activity

<p align="center">
  <img width="495" src="./assets/streak.svg" alt="Total contributions, current streak and longest streak">
</p>

<p align="center">
  <img src="./profile-summary-card-output/tokyonight/3-stats.svg" width="49%" alt="GitHub statistics">
  <img src="./profile-summary-card-output/tokyonight/2-most-commit-language.svg" width="49%" alt="Most used languages by commit">
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/VISHAL-Nk/VISHAL-Nk/output/github-snake-dark.svg">
  <img width="100%" alt="Animated GitHub contribution calendar" src="https://raw.githubusercontent.com/VISHAL-Nk/VISHAL-Nk/output/github-snake.svg">
</picture>

<img src="./assets/footer.svg" width="100%" alt="">
