import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';

const QueryBuilder = ({ query, onQueryChange, onExecute, isLoading }) => {
  const [conditions, setConditions] = useState(query?.conditions || []);

  const parameterOptions = [
    { value: 'temperature', label: 'Temperature (°C)' },
    { value: 'salinity', label: 'Salinity (PSU)' },
    { value: 'pressure', label: 'Pressure (dbar)' },
    { value: 'depth', label: 'Depth (m)' },
    { value: 'oxygen', label: 'Dissolved Oxygen (μmol/kg)' },
    { value: 'ph', label: 'pH' },
    { value: 'date', label: 'Date' },
    { value: 'latitude', label: 'Latitude' },
    { value: 'longitude', label: 'Longitude' }
  ];

  const operatorOptions = [
    { value: '>', label: 'Greater than (>)' },
    { value: '<', label: 'Less than (<)' },
    { value: '>=', label: 'Greater than or equal (≥)' },
    { value: '<=', label: 'Less than or equal (≤)' },
    { value: '=', label: 'Equal to (=)' },
    { value: '!=', label: 'Not equal to (≠)' },
    { value: 'between', label: 'Between' },
    { value: 'in', label: 'In list' }
  ];

  const logicalOptions = [
    { value: 'AND', label: 'AND' },
    { value: 'OR', label: 'OR' }
  ];

  const addCondition = () => {
    const newCondition = {
      id: Date.now(),
      parameter: '',
      operator: '>',
      value: '',
      logical: conditions?.length > 0 ? 'AND' : null
    };
    const updatedConditions = [...conditions, newCondition];
    setConditions(updatedConditions);
    onQueryChange({ ...query, conditions: updatedConditions });
  };

  const removeCondition = (id) => {
    const updatedConditions = conditions?.filter(condition => condition?.id !== id);
    // Remove logical operator from first condition if it exists
    if (updatedConditions?.length > 0) {
      updatedConditions[0].logical = null;
    }
    setConditions(updatedConditions);
    onQueryChange({ ...query, conditions: updatedConditions });
  };

  const updateCondition = (id, field, value) => {
    const updatedConditions = conditions?.map(condition =>
      condition?.id === id ? { ...condition, [field]: value } : condition
    );
    setConditions(updatedConditions);
    onQueryChange({ ...query, conditions: updatedConditions });
  };

  const generateQueryText = () => {
    if (conditions?.length === 0) return 'No conditions defined';
    
    return conditions?.map((condition, index) => {
      const param = parameterOptions?.find(p => p?.value === condition?.parameter)?.label || condition?.parameter;
      const op = operatorOptions?.find(o => o?.value === condition?.operator)?.label || condition?.operator;
      const logical = index > 0 ? ` ${condition?.logical} ` : '';
      
      return `${logical}${param} ${op} ${condition?.value}`;
    })?.join('');
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm">
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <Icon name="Code" size={20} className="text-accent" />
          <h3 className="text-lg font-semibold text-primary">Visual Query Builder</h3>
        </div>
        <Button
          variant="outline"
          size="sm"
          iconName="Plus"
          onClick={addCondition}
        >
          Add Condition
        </Button>
      </div>
      <div className="p-4 space-y-4">
        {/* Query Conditions */}
        {conditions?.length === 0 ? (
          <div className="text-center py-8 text-text-secondary">
            <Icon name="Search" size={48} className="mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium mb-2">No query conditions defined</p>
            <p className="text-sm">Click "Add Condition" to start building your query</p>
          </div>
        ) : (
          <div className="space-y-3">
            {conditions?.map((condition, index) => (
              <div key={condition?.id} className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
                {/* Logical Operator */}
                {index > 0 && (
                  <Select
                    options={logicalOptions}
                    value={condition?.logical}
                    onChange={(value) => updateCondition(condition?.id, 'logical', value)}
                    className="w-20"
                  />
                )}

                {/* Parameter */}
                <Select
                  options={parameterOptions}
                  value={condition?.parameter}
                  onChange={(value) => updateCondition(condition?.id, 'parameter', value)}
                  placeholder="Parameter"
                  searchable
                  className="flex-1"
                />

                {/* Operator */}
                <Select
                  options={operatorOptions}
                  value={condition?.operator}
                  onChange={(value) => updateCondition(condition?.id, 'operator', value)}
                  className="w-32"
                />

                {/* Value */}
                <Input
                  type={condition?.parameter === 'date' ? 'date' : 'text'}
                  placeholder="Value"
                  value={condition?.value}
                  onChange={(e) => updateCondition(condition?.id, 'value', e?.target?.value)}
                  className="w-32"
                />

                {/* Remove Button */}
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="X"
                  onClick={() => removeCondition(condition?.id)}
                  className="text-error hover:text-error"
                />
              </div>
            ))}
          </div>
        )}

        {/* Generated Query Preview */}
        {conditions?.length > 0 && (
          <div className="mt-6 p-4 bg-muted/50 rounded-lg border border-border">
            <h4 className="text-sm font-semibold text-primary mb-2 flex items-center">
              <Icon name="Eye" size={16} className="mr-2" />
              Query Preview
            </h4>
            <div className="font-mono text-sm text-text-secondary bg-background p-3 rounded border">
              {generateQueryText()}
            </div>
          </div>
        )}

        {/* Execute Button */}
        <div className="flex justify-end pt-4 border-t border-border">
          <Button
            variant="default"
            iconName="Play"
            onClick={onExecute}
            loading={isLoading}
            disabled={conditions?.length === 0}
            className="bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            Execute Query
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QueryBuilder;