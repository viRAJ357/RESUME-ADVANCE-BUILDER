import React, { useCallback, useState, useEffect } from 'react';
import ReactFlow, { 
  addEdge, 
  Background, 
  Controls, 
  MiniMap,
  useNodesState,
  useEdgesState,
  Handle,
  Position
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Play, Sparkles, FileText, Code, Globe, Database, Key, Terminal, Cpu } from 'lucide-react';

const CustomNode = ({ data }) => {
  return (
    <div className={`custom-node ${data.className}`} style={{ position: 'relative' }}>
      <Handle type="target" position={Position.Left} style={{ background: '#555' }} />
      
      <div className="node-header">
        <div className="node-icon-bg">{data.icon}</div>
        <div style={{ flex: 1 }}>
          <div className="node-title">{data.label}</div>
          {data.subtext && <div className="node-subtext">{data.subtext}</div>}
        </div>
      </div>

      {(data.className === 'node-ai') && (
        <div className="node-footer">
          <div className="node-tag"><Sparkles size={10} /> Chat Model*</div>
          <div className="node-tag-group">
            <div className="node-tag-item"><Database size={10} /> Memory <div className="plus-icon">+</div></div>
            <div className="node-tag-item"><Cpu size={10} /> Tool <div className="plus-icon">+</div></div>
          </div>
        </div>
      )}

      {data.className === 'node-js' || data.className === 'node-web' ? (
        <div className="node-io-dots">
            <div className="io-dot"></div>
            <div className="io-dot"></div>
        </div>
      ): null}

      <div className="node-plus-bottom">+</div>
      
      <Handle type="source" position={Position.Right} style={{ background: '#555' }} />
    </div>
  );
};

const nodeTypes = {
  custom: CustomNode,
};

const initialNodes = [
  // Trigger
  { 
    id: 'n-trigger', 
    type: 'custom',
    data: { label: 'On form submission', icon: <FileText size={14} />, className: 'node-trigger' }, 
    position: { x: 50, y: 250 }
  },
  // AI Section
  { 
    id: 'n-gen', 
    type: 'custom',
    data: { label: 'Resume Generator', subtext: 'Chat Model', icon: <Cpu size={14} />, className: 'node-ai' }, 
    position: { x: 250, y: 150 }
  },
  { 
    id: 'n-train', 
    type: 'custom',
    data: { label: 'Resume Model Fine-Tuning', subtext: 'Training', icon: <Cpu size={14} />, className: 'node-ai' }, 
    position: { x: 50, y: 450 }
  },
  { 
    id: 'n-latex', 
    type: 'custom',
    data: { label: 'Resume Latex Convertor', subtext: 'Chat Model', icon: <Cpu size={14} />, className: 'node-ai' }, 
    position: { x: 250, y: 350 }
  },
  { 
    id: 'n-model', 
    type: 'custom',
    data: { label: 'Anthropic Chat Model1', subtext: 'Model', icon: <Sparkles size={14} />, className: 'node-ai' }, 
    position: { x: 250, y: 500 }
  },
  // Engine Group (Resume Generator Engine)
  {
    id: 'g-engine',
    data: { label: 'Resume Generator Engine' },
    position: { x: 500, y: 50 },
    className: 'group-node',
    style: { width: 550, height: 500 },
  },
  { 
    id: 'n-js', 
    type: 'custom',
    parentNode: 'g-engine',
    data: { label: 'Code in JavaScript', subtext: 'manual', icon: <Code size={14} />, className: 'node-js' }, 
    position: { x: 20, y: 50 },
    extent: 'parent'
  },
  { 
    id: 'n-fields', 
    type: 'custom',
    parentNode: 'g-engine',
    data: { label: 'Edit Fields3', icon: <Terminal size={14} />, className: 'node-js' }, 
    position: { x: 200, y: 50 },
    extent: 'parent'
  },
  { 
    id: 'n-cookie', 
    type: 'custom',
    parentNode: 'g-engine',
    data: { label: 'Decode Cookie key', icon: <Key size={14} />, className: 'node-js' }, 
    position: { x: 380, y: 50 },
    extent: 'parent'
  },
  { 
    id: 'n-overleaf', 
    type: 'custom',
    parentNode: 'g-engine',
    data: { label: 'Connect Overleaf', subtext: 'GET', icon: <Globe size={14} />, className: 'node-web' }, 
    position: { x: 20, y: 200 },
    extent: 'parent'
  },
  { 
    id: 'n-csrf', 
    type: 'custom',
    parentNode: 'g-engine',
    data: { label: 'Extract csrf', icon: <Terminal size={14} />, className: 'node-js' }, 
    position: { x: 200, y: 200 },
    extent: 'parent'
  },
  { 
    id: 'n-paste', 
    type: 'custom',
    parentNode: 'g-engine',
    data: { label: 'Create Project and Paste Latex', subtext: 'POST', icon: <Globe size={14} />, className: 'node-web' }, 
    position: { x: 380, y: 200 },
    extent: 'parent'
  },
  { 
    id: 'n-id', 
    type: 'custom',
    parentNode: 'g-engine',
    data: { label: 'Extract Project ID', icon: <Terminal size={14} />, className: 'node-js' }, 
    position: { x: 20, y: 350 },
    extent: 'parent'
  },
  { 
    id: 'n-compile', 
    type: 'custom',
    parentNode: 'g-engine',
    data: { label: 'Project Compiler', icon: <Globe size={14} />, className: 'node-web' }, 
    position: { x: 200, y: 350 },
    extent: 'parent'
  },
  { 
    id: 'n-rendered', 
    type: 'custom',
    parentNode: 'g-engine',
    data: { label: 'Rendered Resume PDF', icon: <Database size={14} />, className: 'node-js' }, 
    position: { x: 380, y: 350 },
    extent: 'parent'
  },
  // Final Node
  { 
    id: 'n-final', 
    type: 'custom',
    data: { label: 'Generates Resume PDF', icon: <Globe size={14} />, className: 'node-web' }, 
    position: { x: 1100, y: 250 }
  },
];

const initialEdges = [
  { id: 'e-tr-gen', source: 'n-trigger', target: 'n-gen', animated: true },
  { id: 'e-tr-train', source: 'n-trigger', target: 'n-train', animated: true },
  { id: 'e-train-lat', source: 'n-train', target: 'n-latex', animated: true },
  { id: 'e-gen-eng', source: 'n-gen', target: 'n-js' },
  { id: 'e-js-f', source: 'n-js', target: 'n-fields' },
  { id: 'e-f-c', source: 'n-fields', target: 'n-cookie' },
  { id: 'e-c-ov', source: 'n-cookie', target: 'n-overleaf' },
  { id: 'e-ov-cs', source: 'n-overleaf', target: 'n-csrf' },
  { id: 'e-cs-pa', source: 'n-csrf', target: 'n-paste' },
  { id: 'e-pa-id', source: 'n-paste', target: 'n-id' },
  { id: 'e-id-com', source: 'n-id', target: 'n-compile' },
  { id: 'e-com-ren', source: 'n-compile', target: 'n-rendered' },
  { id: 'e-ren-fin', source: 'n-rendered', target: 'n-final' },
  { id: 'e-mod-lat', source: 'n-model', target: 'n-latex', style: { strokeDasharray: '5,5' } },
];

function WorkflowCanvas() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [isExecuting, setIsExecuting] = useState(false);
  const [resumeText, setResumeText] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [jobDesc, setJobDesc] = useState("");
  const [resumeLink, setResumeLink] = useState(null);

  const onConnect = useCallback((params) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  const handleExecute = async () => {
    if (!resumeText && !resumeFile) {
      alert("Please enter Resume text or upload a PDF!");
      return;
    }
    if (!jobDesc) {
      alert("Please enter a Job Description!");
      return;
    }
    
    setIsExecuting(true);
    setEdges((eds) => eds.map(e => ({ ...e, animated: true })));

    // Simulate training delay
    await new Promise(r => setTimeout(r, 2000));

    const formData = new FormData();
    formData.append("job_description", jobDesc);
    if (resumeFile) {
      formData.append("resume_file", resumeFile);
    } else {
      formData.append("resume_text", resumeText);
    }

    try {
      const resp = await fetch('/api/optimize', {
        method: 'POST',
        body: formData
      });
      const data = await resp.json();

      // Step: Model Fine-Tuning
      await fetch('/api/train-model', { method: 'POST' });
      
      const pdfResp = await fetch('/api/generate-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data.optimized_data)
      });
      const pdfData = await pdfResp.json();
      const finalUrl = window.location.origin + '/' + pdfData.pdf_path;
      setResumeLink(finalUrl);
    } catch (e) {
      console.error(e);
    } finally {
      setIsExecuting(false);
      setEdges((eds) => eds.map(e => ({ ...e, animated: false })));
    }
  };

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('auto') === 'true') {
      handleExecute();
    }
  }, []);

  return (
    <div className="canvas-container">
      <div className="controls-panel">
        <h3 style={{ margin: '0 0 10px 0', color: '#f59e0b', fontSize: '1rem' }}>Automation Inputs</h3>
        <textarea 
          placeholder="Paste Current Resume text..." 
          value={resumeText}
          onChange={(e) => setResumeText(e.target.value)}
          style={{ width: '100%', height: '80px', background: '#0d1117', border: '1px solid #30363d', color: '#c9d1d9', borderRadius: '4px', marginBottom: '10px', padding: '8px' }}
        />
        <textarea 
          placeholder="Paste Job Description..." 
          value={jobDesc}
          onChange={(e) => setJobDesc(e.target.value)}
          style={{ width: '100%', height: '80px', background: '#0d1117', border: '1px solid #30363d', color: '#c9d1d9', borderRadius: '4px', marginBottom: '10px', padding: '8px' }}
        />
        <div style={{ marginBottom: '10px' }}>
          <label style={{ display: 'block', fontSize: '0.65rem', color: '#6c7293', marginBottom: '4px' }}>OR Upload PDF:</label>
          <input 
            type="file" 
            accept=".pdf" 
            onChange={(e) => setResumeFile(e.target.files[0])}
            style={{ width: '100%', fontSize: '0.7rem', color: '#c9d1d9' }}
          />
        </div>
        <button className="btn-execute" onClick={handleExecute} disabled={isExecuting} style={{ width: '100%', justifyContent: 'center' }}>
          <Play size={18} /> {isExecuting ? 'Executing...' : 'Generate Resume'}
        </button>
        {resumeLink && (
          <div style={{ marginTop: '12px', padding: '10px', background: 'rgba(88,166,255,0.1)', border: '1px solid #58a6ff', borderRadius: '6px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.7rem', color: '#8b949e', marginBottom: '6px' }}>✅ Resume Generated!</div>
            <a 
              href={resumeLink} 
              target="_blank" 
              rel="noreferrer"
              style={{ color: '#58a6ff', fontSize: '0.8rem', fontWeight: 'bold', textDecoration: 'underline', wordBreak: 'break-all' }}
            >
              👁️ Click here to view your resume
            </a>
          </div>
        )}
      </div>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
      >
        <Background color="#30363d" gap={20} />
        <Controls />
        <MiniMap nodeStrokeColor="#58a6ff" maskColor="rgba(0, 0, 0, 0.1)" />
      </ReactFlow>
    </div>
  );
}

export default WorkflowCanvas;
