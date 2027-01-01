import React from 'react';
// Import the original mapper
import MDXComponents from '@theme-original/MDXComponents';
// import more items
import Link from '@docusaurus/Link';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import Button from "../components/button";
import APIEndpoint from "../components/APIEndpoint";

export default {
  // list the components which should be automatically imported to all .mdx
  // files
  ...MDXComponents, Link, Tabs, TabItem, Button, APIEndpoint
};