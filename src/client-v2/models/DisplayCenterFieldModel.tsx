import React from 'react';
import { ClickableFieldModel } from '@nocobase/client-v2';
import { DisplayItemModel } from '@nocobase/flow-engine';
import { tExpr } from '../locale';
import { Tag } from 'antd'; 

export class DisplayCenterFieldModel extends ClickableFieldModel {

  public renderComponent(value: any) {
    const React = this.context.React;
    const { prefix, suffix, overflowMode } = this.context.model?.props || {};

    const rawValue = value !== undefined && value !== null ? value : this.context.value;
    
    let displayText = rawValue;
    let optionColor = ''; 

    // 【修正】optionsが格納されている可能性のある場所をすべて網羅して探索
    const options = 
      this.context.field?.props?.options || // ルート1: field.props.options
      this.context.model?.props?.options || // ルート2: model.props.options
      this.context.field?.schema?.['x-component-props']?.['options'] || // ルート3: schema定義
      this.context.field?.dataSource ||    // ルート4: データソース直下
      [];

    // デバッグ用（もしラベルが出ない場合はコンソールでoptionsの場所を特定します）
    console.log('=== [DEBUG] Options Search ===');
    console.log('Detected options:', options);
    console.log('Current field object:', this.context.field);

    const currentOption = options.find((opt: any) => String(opt.value) === String(rawValue));

    if (currentOption) {
      displayText = currentOption.label; 
      optionColor = currentOption.color;  
    }

    const whiteSpace = overflowMode === 'wrap' ? 'pre-line' : 'nowrap';
  
    const fieldStyle = {
      display: 'flex',
      width: '100%',
      whiteSpace: whiteSpace,
      justifyContent: 'center', 
      alignItems: 'center',     
    } as const;

    if (displayText === undefined || displayText === null || displayText === '') {
      return null;
    }

    return (
      <span style={fieldStyle}>
        {prefix}
        {optionColor ? (
          <Tag color={optionColor} style={{ marginRight: 0 }}>
            {String(displayText)}
          </Tag>
        ) : (
          String(displayText)
        )}
        {suffix}
      </span>
    );
  }
}

DisplayCenterFieldModel.define({
  label: tExpr('Center-aligned-Text'),
});

DisplayItemModel.bindModelToInterface('DisplayCenterFieldModel', [
  'input',
  'integer',
  'select',
  'radioGroup'
]);
