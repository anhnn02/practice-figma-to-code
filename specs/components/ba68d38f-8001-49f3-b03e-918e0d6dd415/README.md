# SpeX Design Specs

**Export Mode**: Individual Instance References

## File Structure

- `component_set_table.md` - Markdown table with visual previews of all component set level 1 children
- `/specs_document/` - AI-generated component specifications in markdown format
- `/icons/` - SVG icon exports
- `/ellipses/` - Extracted ellipse arc data (startingAngle, endingAngle, innerRadius)
- `/previews/` - PNG previews of top-level components and component set variants
- `/manifest.yaml` - Lists all files in the export

## Specs Document

Component specifications are contained in markdown files within the `/specs_document/` directory:

- Each component has its own markdown file named by component ID
- AI-generated specifications optimized for development tools
- Includes code implementation references (`codeFilePath`, `codeComponent`)
- Contains component metadata and design intent

## Component Set Table

The `component_set_table.md` file provides a visual catalog of all component set level 1 children:

**Table Format:**

<table>
<tr><th>Preview</th><th>id</th><th>name</th><th>type</th></tr>
<tr><td>![preview](/previews/component-id.png)</td><td>component-id</td><td>Component Name</td><td>COMPONENT</td></tr>
<tr><td>N/A</td><td>another-id</td><td>Another Component</td><td>COMPONENT</td></tr>
</table>

**Table Features:**
- Visual preview images embedded directly in markdown
- Component IDs for cross-referencing with specs
- Component names and types for easy identification
- "N/A" placeholders for components that couldn't be exported

## Export Structure

```
/specs_document/
  select-type-basic-state-default-destructive-no-3933.md
  select-type-country-state-default-destructive-no-3933.md
  select-type-payment-method-state-default-destructive-no-3933.md
/previews/
  component-1.png                                          # Top-level component
  select-type-basic-state-default-destructive-no-3933.png # Component set variant
  select-type-country-state-default-destructive-no-3933.png
/icons/
  icon-name-1.svg
/ellipses/
  bg-ring-123.yaml                                         # Ellipse arc data
component_set_table.md                                     # Table with visual previews
screen.yaml                                                # Main component specs
manifest.yaml
README.md
```

## Preview Images

- **Top-level components**: PNG previews of selected components
- **Component set variants**: PNG previews of level 1 children in component sets
- Preview filenames use component IDs for easy reference
- Component set table includes embedded preview images
- Shows "N/A" for components that failed to export

## Fine Tuning Metadata

Components can include code implementation metadata:
- `codeFilePath`: Specifies the path to the implementation file
- `codeComponent`: Identifies the component name in code

This metadata facilitates direct mapping between design and code.
