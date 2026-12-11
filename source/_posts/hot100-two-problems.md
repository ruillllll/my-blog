---
title: Hot 100 二叉树笔记（543、108）
date: 2026-12-11 00:00:00
layout: post
description: 按手写页序记录二叉树的直径和将有序数组转换成二叉搜索树两道题。
section: notes
categories:
  - 学习笔记
  - 编程学习
tags:
  - Hot 100
  - 二叉树
  - 递归
math: true
---

## 543. 二叉树的直径

图 1

~~~text
    1
   / \
  2   3
 / \
4   5
~~~

### 思路

深度优先搜索。递归。

创一个 `depth()` 的递归函数，做 2 件事。

1. 记录每个节点深度。
2. 再记录经过某个节点的直径。

核心是直径可以看成过某一个父节点的左右长度之和。

### 递归过程

~~~text
depth(node)
    if node == None:
        return 0
    L = depth(node.left)
    R = depth(node.right)
    self.ans = max(L + R, self.ans)
    return max(L, R) + 1
~~~

原稿用蓝框标出 `self.ans = max(L + R, self.ans)`，旁注为「$L+R$ 就是这个 `node` 的直径」。

### 复杂度

- 时间复杂度为 $O(N)$，每个节点都访问一次 `depth()`。
- 空间复杂度为 $O(\mathrm{height})$，递归函数会在递归过程中为每一层递归函数分配栈空间。

## 108. 将有序数组转换成二叉搜索树

BST（Binary Search Tree）

### 定义与题目要求

对树中任意节点，左子树所有节点值 $< \texttt{node.val}$，右子树所有节点值 $> \texttt{node.val}$。左右子树本身也是 BST。

题目要求是平衡二叉搜索树。该树所有节点左右子树高度相差不超过 $1$。

### 示例

`[-10, -3, 0, 5, 9]`

~~~text
       0
      / \
    -3   9
    /   /
 -10   5
~~~

### 思路

每次选最中间作为父节点，左边、右边分别继续分。

有 3 种情况。

| 选法 | 下标 |
| --- | --- |
| 中间的左边一个 | $\left\lfloor \frac{\texttt{left}+\texttt{right}}{2} \right\rfloor$ |
| 中间的右边一个 | $\left\lfloor \frac{\texttt{left}+\texttt{right}+1}{2} \right\rfloor$ |
| 中间的任意一个 | $\left\lfloor \frac{\texttt{left}+\texttt{right}+\texttt{rand.nextInt}(2)}{2} \right\rfloor$ |

**BST 的中序遍历就是升序数组。**

### 复杂度

- 时间复杂度为 $O(N)$，每个数字只访问一次。
- 空间复杂度为 $O(\log N)$，对应递归栈。
