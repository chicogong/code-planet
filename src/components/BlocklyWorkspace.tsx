"use client";

import React, { useEffect, useRef } from "react";
import * as Blockly from "blockly";
import "blockly/blocks";
import * as ZhHans from "blockly/msg/zh-hans";
import { javascriptGenerator } from "blockly/javascript";
import { useGameContext } from "@/lib/gameContext";

// Set locale to Chinese
// eslint-disable-next-line @typescript-eslint/no-explicit-any
Blockly.setLocale(ZhHans as any);

// Define custom blocks
Blockly.defineBlocksWithJsonArray([
  {
    "type": "aimake_move_right",
    "message0": "向右移动 %1 步",
    "args0": [{ "type": "field_number", "name": "STEPS", "value": 20 }],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 230,
    "tooltip": "角色向右移动"
  },
  {
    "type": "aimake_move_left",
    "message0": "向左移动 %1 步",
    "args0": [{ "type": "field_number", "name": "STEPS", "value": 20 }],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 230,
    "tooltip": "角色向左移动"
  },
  {
    "type": "aimake_move_up",
    "message0": "向上移动 %1 步",
    "args0": [{ "type": "field_number", "name": "STEPS", "value": 20 }],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 230,
    "tooltip": "角色向上移动"
  },
  {
    "type": "aimake_move_down",
    "message0": "向下移动 %1 步",
    "args0": [{ "type": "field_number", "name": "STEPS", "value": 20 }],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 230,
    "tooltip": "角色向下移动"
  },
  {
    "type": "aimake_move_steps",
    "message0": "移动 %1 步",
    "args0": [{ "type": "field_number", "name": "STEPS", "value": 20 }],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 230,
    "tooltip": "角色沿当前方向移动"
  },
  {
    "type": "aimake_turn_right",
    "message0": "向右旋转 %1 度",
    "args0": [{ "type": "field_angle", "name": "DEGREES", "angle": 15 }],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 230,
    "tooltip": "角色向右旋转"
  },
  {
    "type": "aimake_bounce_if_on_edge",
    "message0": "碰到边缘就反弹",
    "previousStatement": null,
    "nextStatement": null,
    "colour": 230,
    "tooltip": "如果角色碰到屏幕边缘则反弹"
  },
  {
    "type": "aimake_say",
    "message0": "说出 %1",
    "args0": [{ "type": "field_input", "name": "TEXT", "text": "你好！" }],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 160,
    "tooltip": "让角色说话"
  },
  {
    "type": "aimake_play_sound",
    "message0": "播放声音 %1",
    "args0": [
      {
        "type": "field_dropdown",
        "name": "SOUND",
        "options": [
          ["哔哔声 (Beep)", "beep"],
          ["波普声 (Pop)", "pop"],
          ["金币声 (Coin)", "coin"]
        ]
      }
    ],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 160,
    "tooltip": "播放音效"
  },
  {
    "type": "aimake_wait",
    "message0": "等待 %1 秒",
    "args0": [{ "type": "field_number", "name": "SECONDS", "value": 1 }],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 120,
    "tooltip": "暂停一段时间"
  },
  {
    "type": "aimake_reset",
    "message0": "重置位置",
    "previousStatement": null,
    "nextStatement": null,
    "colour": 120,
    "tooltip": "将角色重置到中心点"
  },
  {
    "type": "aimake_change_sprite",
    "message0": "换上背包里第 %1 个造物",
    "args0": [{ "type": "field_number", "name": "INDEX", "value": 1, "min": 1, "precision": 1 }],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 160,
    "tooltip": "从星际背包中选择一个创作好的角色换上"
  }
]);

// Define generators for custom blocks
javascriptGenerator.forBlock['aimake_move_right'] = function(block: Blockly.Block) {
  const steps = block.getFieldValue('STEPS');
  return `await api.move(${steps}, 0);\n`;
};
javascriptGenerator.forBlock['aimake_move_left'] = function(block: Blockly.Block) {
  const steps = block.getFieldValue('STEPS');
  return `await api.move(-${steps}, 0);\n`;
};
javascriptGenerator.forBlock['aimake_move_up'] = function(block: Blockly.Block) {
  const steps = block.getFieldValue('STEPS');
  return `await api.move(0, -${steps});\n`;
};
javascriptGenerator.forBlock['aimake_move_down'] = function(block: Blockly.Block) {
  const steps = block.getFieldValue('STEPS');
  return `await api.move(0, ${steps});\n`;
};
javascriptGenerator.forBlock['aimake_move_steps'] = function(block: Blockly.Block) {
  const steps = block.getFieldValue('STEPS');
  return `await api.moveSteps(${steps});\n`;
};
javascriptGenerator.forBlock['aimake_turn_right'] = function(block: Blockly.Block) {
  const degrees = block.getFieldValue('DEGREES');
  return `await api.turn(${degrees});\n`;
};
javascriptGenerator.forBlock['aimake_bounce_if_on_edge'] = function() {
  return `await api.bounceIfOnEdge();\n`;
};
javascriptGenerator.forBlock['aimake_say'] = function(block: Blockly.Block) {
  const text = block.getFieldValue('TEXT');
  return `await api.say("${text}");\n`;
};
javascriptGenerator.forBlock['aimake_play_sound'] = function(block: Blockly.Block) {
  const sound = block.getFieldValue('SOUND');
  return `await api.playSound("${sound}");\n`;
};
javascriptGenerator.forBlock['aimake_wait'] = function(block: Blockly.Block) {
  const seconds = block.getFieldValue('SECONDS');
  return `await api.wait(${Number(seconds) * 1000});\n`;
};
javascriptGenerator.forBlock['aimake_reset'] = function() {
  return `await api.reset();\n`;
};
javascriptGenerator.forBlock['aimake_change_sprite'] = function(block: Blockly.Block) {
  const index = block.getFieldValue('INDEX');
  return `await api.changeSprite(${index});\n`;
};

const INITIAL_TOOLBOX = {
  kind: "categoryToolbox",
  contents: [
    {
      kind: "category",
      name: "动作",
      colour: 230,
      contents: [
        { kind: "block", type: "aimake_move_steps" },
        { kind: "block", type: "aimake_turn_right" },
        { kind: "block", type: "aimake_bounce_if_on_edge" },
        { kind: "block", type: "aimake_move_right" },
        { kind: "block", type: "aimake_move_left" },
        { kind: "block", type: "aimake_move_up" },
        { kind: "block", type: "aimake_move_down" },
      ],
    },
    {
      kind: "category",
      name: "外观与声音",
      colour: 160,
      contents: [
        { kind: "block", type: "aimake_change_sprite" },
        { kind: "block", type: "aimake_say" },
        { kind: "block", type: "aimake_play_sound" },
      ],
    },
    {
      kind: "category",
      name: "控制",
      colour: 120,
      contents: [
        { kind: "block", type: "aimake_wait" },
        { kind: "block", type: "aimake_reset" },
        { kind: "block", type: "controls_repeat" },
      ],
    }
  ],
};

export function BlocklyWorkspace() {
  const blocklyDiv = useRef<HTMLDivElement>(null);
  const workspaceRef = useRef<Blockly.WorkspaceSvg | null>(null);
  const { setGeneratedCode } = useGameContext();

  useEffect(() => {
    if (!blocklyDiv.current) return;
    
    if (!workspaceRef.current) {
      workspaceRef.current = Blockly.inject(blocklyDiv.current, {
        toolbox: INITIAL_TOOLBOX,
        sounds: false,
        grid: { spacing: 20, length: 3, colour: "#a9b7c5", snap: true },
        trashcan: true,
        move: { scrollbars: true, drag: true, wheel: true },
        zoom: { controls: true, wheel: true, startScale: 0.9, maxScale: 2, minScale: 0.45, scaleSpeed: 1.2 },
      });

      workspaceRef.current.addChangeListener(() => {
        if (!workspaceRef.current) return;
        // Generate JavaScript code
        const code = javascriptGenerator.workspaceToCode(workspaceRef.current);
        setGeneratedCode(code);
        
        // Save to URL hash for easy sharing
        try {
          const xml = Blockly.Xml.workspaceToDom(workspaceRef.current);
          const xmlText = Blockly.Xml.domToText(xml);
          // Only update hash if it's not empty, to avoid spamming history with empty state
          if (xmlText.includes('<block')) {
            const encoded = btoa(encodeURIComponent(xmlText));
            window.history.replaceState(null, "", "#" + encoded);
          }
        } catch {
          // Ignore serialization errors during active dragging
        }
      });

      // Load from URL hash if present
      if (window.location.hash && window.location.hash.length > 1) {
        try {
          const encoded = window.location.hash.substring(1);
          const xmlText = decodeURIComponent(atob(encoded));
          const parser = new DOMParser();
          const doc = parser.parseFromString(xmlText, "text/xml");
          const xml = doc.documentElement;
          Blockly.Xml.domToWorkspace(xml, workspaceRef.current);
        } catch (e) {
          console.error("Failed to load workspace from hash", e);
        }
      } else {
        const starterXml = `
          <xml xmlns="https://developers.google.com/blockly/xml">
            <block type="aimake_say" x="44" y="42">
              <field name="TEXT">准备出发！</field>
              <next>
                <block type="aimake_move_right">
                  <field name="STEPS">80</field>
                </block>
              </next>
            </block>
          </xml>`;
        const parser = new DOMParser();
        const doc = parser.parseFromString(starterXml, "text/xml");
        Blockly.Xml.domToWorkspace(doc.documentElement, workspaceRef.current);
      }

      const handleResize = () => {
        if (workspaceRef.current) Blockly.svgResize(workspaceRef.current);
      };
      window.addEventListener("resize", handleResize);
      const resizeObserver = new ResizeObserver(handleResize);
      resizeObserver.observe(blocklyDiv.current);
      return () => {
        window.removeEventListener("resize", handleResize);
        resizeObserver.disconnect();
        if (workspaceRef.current) {
          workspaceRef.current.dispose();
          workspaceRef.current = null;
        }
      };
    }
  }, [setGeneratedCode]);

  return (
    <div className="relative h-full w-full" aria-label="积木编程画布">
      <div ref={blocklyDiv} className="absolute inset-0" />
    </div>
  );
}
