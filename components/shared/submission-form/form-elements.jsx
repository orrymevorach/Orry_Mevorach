'use client';
import styles from './submission-form.module.scss';
import { InputLabel, MenuItem, Select, TextareaAutosize } from '@mui/material';
import { useState } from 'react';
import clsx from 'clsx';
import Input from '../input/input';

const Label = ({ id, label, isRequired, labelClassNames }) => {
  return (
    <InputLabel className={clsx(styles.inputLabel, labelClassNames)} id={id}>
      {label}
      {isRequired && <span style={{ color: 'red' }}>*</span>}
    </InputLabel>
  );
};

export default function GetFormElement({
  type,
  label,
  id,
  value,
  handleChange,
  dropdownItems = [],
  placeholder = '',
  minRows = 1,
  required = false,
  maxWordCount = null,
  inputClassNames = '',
  labelClassNames = '',
  inputContainerClassNames = '',
  items = [],
}) {
  const [wordCount, setWordCount] = useState(0); // used for textarea
  switch (type) {
    case 'row':
      return (
        <div className={clsx(styles.formRow, inputContainerClassNames)}>
          {items?.map((elementConfig, index) => (
            <GetFormElement
              key={`${index}-submission-form`}
              {...elementConfig}
              inputClassNames={elementConfig.inputClassNames}
              labelClassNames={elementConfig.labelClassNames}
              inputContainerClassNames={elementConfig.inputContainerClassNames}
            />
          ))}
        </div>
      );
    case 'dropdown':
      return (
        <div
          className={clsx(styles.formFieldContainer, inputContainerClassNames)}
        >
          <Label
            label={label}
            id={id}
            isRequired={required}
            labelClassNames={labelClassNames}
          />
          <Select
            required={required}
            id={`${id}-label`}
            value={value}
            className={styles.dropdown}
            onChange={e => handleChange(e.target.value)}
          >
            {dropdownItems.map(item => {
              return (
                <MenuItem key={item} value={item}>
                  {item}
                </MenuItem>
              );
            })}
          </Select>
        </div>
      );
    case 'text':
      return (
        <div
          className={clsx(styles.formFieldContainer, inputContainerClassNames)}
        >
          {label && (
            <Label
              label={label}
              id={id}
              isRequired={required}
              labelClassNames={labelClassNames}
            />
          )}
          <Input
            handleChange={e => handleChange(e.target.value)}
            placeholder={placeholder}
            value={value}
            classNames={clsx(styles.input, inputClassNames)}
            required={required}
          />
        </div>
      );
    case 'textarea':
      return (
        <div className={styles.formFieldContainer}>
          {label && (
            <Label
              label={label}
              id={id}
              isRequired={required}
              labelClassNames={labelClassNames}
            />
          )}
          <Input
            type="textarea"
            value={value}
            handleChange={e => {
              setWordCount(e.target.value.split(' ').length);
              handleChange(e.target.value);
            }}
            rows={minRows}
            className={styles.textarea}
            required={required}
            placeholder={placeholder}
          />
          {maxWordCount && (
            <p className={styles.wordCount}>
              {wordCount}/{maxWordCount}
            </p>
          )}
        </div>
      );
    case 'date':
      return (
        <div
          className={clsx(styles.formFieldContainer, inputContainerClassNames)}
        >
          <Label
            label={label}
            id={id}
            isRequired={required}
            labelClassNames={labelClassNames}
          />
          <Input
            handleChange={e => handleChange(e.target.value)}
            value={value}
            type="date" // this makes it a date picker
            classNames={clsx(styles.input, inputClassNames)}
            required={required}
          />
        </div>
      );
  }
}
