import { useCallback, useEffect, useRef } from 'react'
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  useReactFlow,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import type { Node, Edge, NodeTypes, EdgeTypes } from '@xyflow/react'
import { CourseNode } from './CourseNode'
import { AndEdge } from './AndEdge'
import { OrEdge } from './OrEdge'
import { PostreqEdge } from './PostreqEdge'
import { Legend } from './Legend'
import { useGraphStore } from '../stores/graphStore'
import { useGraphData } from '../hooks/useGraphData'

const nodeTypes: NodeTypes = { course: CourseNode }
const edgeTypes: EdgeTypes = {
  andEdge: AndEdge,
  orEdge: OrEdge,
  postreqEdge: PostreqEdge,
}

export function GraphCanvas() {
  const { expandNode, collapseNode, selectNode, selectedNodeID, expandedNodes, rootCourseID } =
    useGraphStore()
  const { nodes, edges, isInitialLoading } = useGraphData()
  const { fitView } = useReactFlow()

  // Fit view whenever the graph grows — use rAF so layout has settled before fitting
  const prevNodeCountRef = useRef(0)
  useEffect(() => {
    if (nodes.length > prevNodeCountRef.current) {
      prevNodeCountRef.current = nodes.length
      requestAnimationFrame(() => fitView({ padding: 0.15, duration: 400 }))
    }
  }, [nodes.length, fitView])

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      selectNode(node.id)
    },
    [selectNode],
  )

  /**
   * Double-click toggles expansion:
   *   - Unexpanded nodes: load and display their prereqs.
   *   - Already-expanded non-root nodes: collapse (remove their prereqs from the graph).
   *   - Root: always keep expanded.
   */
  const onNodeDoubleClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      const isExpanded = expandedNodes.has(node.id)
      const isRoot = node.id === rootCourseID

      if (isExpanded && !isRoot) {
        collapseNode(node.id)
      } else {
        expandNode(node.id)
      }
    },
    [expandNode, collapseNode, expandedNodes, rootCourseID],
  )

  const onPaneClick = useCallback(() => {
    selectNode(null)
  }, [selectNode])

  const styledNodes = nodes.map((n) => ({
    ...n,
    selected: n.id === selectedNodeID,
  }))

  return (
    <div className="graph-canvas-wrap">
      <ReactFlow
        nodes={styledNodes}
        edges={edges as Edge[]}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onNodeClick={onNodeClick}
        onNodeDoubleClick={onNodeDoubleClick}
        onPaneClick={onPaneClick}
        fitView
        fitViewOptions={{ padding: 0.15 }}
        minZoom={0.1}
        maxZoom={2.5}
        defaultEdgeOptions={{
          markerEnd: {
            type: 'arrowclosed' as const,
            color: '#252538',
            width: 12,
            height: 12,
          },
        }}
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          color="#1C1C2A"
          size={1.5}
          gap={24}
        />
        <Controls showInteractive={false} />
        <MiniMap
          nodeColor={(n) => {
            const nodeData = n.data as { isRoot?: boolean }
            return nodeData.isRoot === true ? '#C41230' : '#252538'
          }}
          maskColor="rgba(12, 12, 15, 0.75)"
        />
      </ReactFlow>

      <Legend />

      {isInitialLoading && (
        <div className="graph-loading-overlay">
          <div className="graph-loading-inner">
            <div className="loading-spinner" />
            <span>Loading graph…</span>
          </div>
        </div>
      )}
    </div>
  )
}
