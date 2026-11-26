// Har topic ya to ek simple text hai, ya { t: 'topic', s: ['subtopic', ...] }.
// Check karne wali cheezein: subtopics (agar hain) warna topic khud.

export const subjects = [
  {
    id: 'ds',
    name: 'Data Structures',
    units: [
      {
        title: 'Unit 1: Growth of Functions, Recurrence Relations',
        topics: [
          'Functions Used in Analysis',
          'Asymptotic Notations',
          'Asymptotic Analysis',
          'Recurrence Relations',
          'Recursion Trees',
          'Master Theorem',
        ],
      },
      {
        title: 'Unit 2: Arrays, Linked Lists, Stacks, Queues',
        topics: [
          { t: 'Arrays', s: ['Array Operations', 'Applications of Arrays', 'Two-Dimensional Arrays', 'Dynamic Allocation of Arrays'] },
          { t: 'Linked Lists', s: ['Singly Linked Lists', 'Doubly Linked Lists', 'Circularly Linked Lists'] },
          { t: 'Stacks', s: ['Stack as an ADT', 'Stack Implementation Using Arrays', 'Stack Implementation Using Linked Lists', 'Applications of Stacks'] },
          { t: 'Queues', s: ['Queue as an ADT', 'Queue Implementation Using Arrays', 'Queue Implementation Using Linked Lists'] },
          'Time Complexity Analysis',
        ],
      },
      {
        title: 'Unit 3: Recursion',
        topics: ['Recursive Functions', 'Linear Recursion', 'Binary Recursion'],
      },
      {
        title: 'Unit 4: Trees, Binary Trees',
        topics: [
          { t: 'Trees', s: ['Definition and Properties', 'Tree Traversal Algorithms', 'Time Complexity Analysis'] },
          { t: 'Binary Trees', s: ['Definition and Properties', 'Binary Tree Traversals', 'Time Complexity Analysis'] },
        ],
      },
      {
        title: 'Unit 5: Binary Search Trees, Balanced Search Trees',
        topics: [
          { t: 'Binary Search Trees (BST)', s: ['Search Operation', 'Insert Operation', 'Delete Operation', 'Time Complexity Analysis'] },
          { t: 'Balanced Search Trees', s: ['Insert Operation', 'Search Operation', 'Time Complexity Analysis'] },
        ],
      },
      {
        title: 'Unit 6: Binary Heap',
        topics: [{ t: 'Binary Heaps', s: ['Heaps', 'Heap Operations'] }],
      },
    ],
  },
  {
    id: 'dm',
    name: 'Data Mining',
    units: [
      {
        title: 'Chapter 1: Introduction',
        topics: ['1.1 What Is Data Mining?', '1.2 Challenges', '1.3 Data Mining Origins', '1.4 Data Mining Tasks'],
      },
      {
        title: 'Chapter 2: Data Mining Techniques',
        topics: [
          '2.1 Types of Data',
          '2.2 Data Quality',
          '2.3.1 Aggregation',
          '2.3.2 Sampling',
          '2.3.3 Dimensionality Reduction (Introduction)',
          '2.3.4 Feature Subset Selection (Introduction)',
          '2.3.5 Feature Creation (Introduction)',
          '2.3.6 Binarization and Discretization of Continuous Attributes',
          '2.3.7 Variable Transformations',
          '2.4.2 Similarity and Dissimilarity between Simple Attributes',
          '2.4.3 Dissimilarity between Data Objects (excluding properties)',
        ],
      },
      {
        title: 'Chapter 3: Classification',
        topics: [
          '3.1 Basic Concepts',
          '3.2 General Framework for Classification',
          '3.3 Decision Tree Classifier',
          '3.4 Model Overfitting (Introduction)',
          '3.6 Model Evaluation',
        ],
      },
      {
        title: 'Chapter 6: Classification: Alternative Techniques',
        topics: [
          '6.3 Nearest Neighbor Classifiers',
          '6.4 Naive Bayes Classifier',
          '6.11 Class Imbalance Problem',
          '6.11.2 Evaluating Performance',
        ],
      },
      {
        title: 'Chapter 4: Association Analysis',
        topics: [
          '4.1 Preliminaries',
          '4.2 Frequent Itemset Generation (up to 4.2.2)',
          '4.3 Rule Generation (Introduction)',
          '4.3.1 Confidence Based Pruning',
        ],
      },
      {
        title: 'Chapter 5: Cluster Analysis',
        topics: [
          '5.1 Overview (up to 5.1.3: Well-separated and Density-based)',
          '5.2 K-Means (5.2.1 up to Data in Euclidean Space)',
          '5.2.5 Strengths and Weaknesses',
          '5.4 DBSCAN',
          '5.5.1 Cluster Evaluation',
          '5.5.5 Cluster Evaluation',
          '5.5.7 Cluster Evaluation',
        ],
      },
    ],
  },
  {
    id: 'ai',
    name: 'Artificial Intelligence',
    // AI ka syllabus abhi mila nahi. Mil jaye to yahan units daal denge.
    units: [],
  },
  {
    id: 'os',
    name: 'Operating Systems',
    units: [
      {
        title: 'Unit 1: Introduction',
        topics: [
          { t: '1.1 Operating Systems (OS)', s: ['Definition', 'Purpose'] },
          '1.2 Multiprogrammed Systems',
          '1.3 Time Sharing Systems',
          '1.4 OS Structure',
          { t: '1.5 OS Operations', s: ['Dual-mode', 'Multi-mode'] },
          '1.6 OS as Resource Manager',
        ],
      },
      {
        title: 'Unit 2: Operating System Structures',
        topics: [
          '2.1 OS Services',
          { t: '2.2 System Calls', s: ['Process Control', 'File Management', 'Device Management', 'Information Maintenance', 'Inter-process Communication', 'Protection'] },
          '2.3 System Programs',
          { t: '2.4 OS Structure', s: ['Simple', 'Layered', 'Microkernel', 'Modular'] },
        ],
      },
      {
        title: 'Unit 3: Process Management',
        topics: [
          '3.1 Process Concept',
          '3.2 Process States',
          '3.3 Process Control Block (PCB)',
          '3.4 Process Scheduling',
          '3.5 Schedulers',
          '3.6 Context Switch',
          '3.7 Operations on Processes',
          '3.8 Threads',
          '3.9 Multicore Programming',
          '3.10 Multithreading Models',
          '3.11 PThreads',
          { t: '3.12 Process Scheduling Algorithms', s: ['First Come First Served (FCFS)', 'Shortest-Job-First (SJF)', 'Priority Scheduling', 'Round-Robin (RR)'] },
          { t: '3.13 Process Synchronization', s: ['Critical-Section Problem', "Peterson's Solution"] },
          '3.14 Deadlock Characterization',
          '3.15 Deadlock Handling',
        ],
      },
      {
        title: 'Unit 4: Memory Management',
        topics: [
          '4.1 Physical and Logical Address Space',
          '4.2 Swapping',
          { t: '4.3 Contiguous Memory Allocation', s: ['Fixed Partitions', 'Variable Partitions'] },
          '4.4 Segmentation',
          '4.5 Paging',
          { t: '4.6 Virtual Memory Management', s: ['Demand Paging'] },
          { t: '4.7 Page Replacement Algorithms', s: ['FIFO', 'Optimal', 'LRU'] },
        ],
      },
      {
        title: 'Unit 5: File System',
        topics: [
          '5.1 File Concepts',
          '5.2 File Attributes',
          '5.3 File Access Methods',
          { t: '5.4 Directory Structure', s: ['Single-Level', 'Two-Level', 'Tree-Structured', 'Acyclic-Graph'] },
          { t: '5.5 Mass Storage Structure', s: ['Magnetic Disks', 'Solid-State Disks', 'Magnetic Tapes'] },
          { t: '5.6 Disk Scheduling Algorithms', s: ['FCFS', 'SSTF', 'SCAN', 'C-SCAN', 'LOOK', 'C-LOOK'] },
        ],
      },
    ],
  },
]

// Har checkable item ko ek pakka key milti hai, jaise "ds:1.0.2"
export function unitItems(subjectId, unit, ui) {
  const out = []
  unit.topics.forEach((topic, ti) => {
    if (typeof topic === 'string') {
      out.push({ key: `${subjectId}:${ui}.${ti}`, label: topic })
    } else {
      topic.s.forEach((s, si) => {
        out.push({ key: `${subjectId}:${ui}.${ti}.${si}`, label: s })
      })
    }
  })
  return out
}

export function subjectKeys(subject) {
  return subject.units.flatMap((u, ui) => unitItems(subject.id, u, ui).map((i) => i.key))
}
