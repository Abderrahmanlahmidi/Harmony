import { FileUpload } from "harmony-react-ui";

export const fileUploadExamples = [
  {
    title: "Basic Upload",
    description: "A clean dropzone with label, helper text, and file list.",
    code: `import { FileUpload } from "harmony-react-ui";

export default function BasicUpload() {
  return (
    <FileUpload
      label="Project Files"
      description="Drag and drop or click to select files."
      helperText="PDF, PNG, or JPG up to 10MB."
      accept=".pdf,.png,.jpg,.jpeg"
    />
  );
}`,
    children: (
      <div className="w-full max-w-xl">
        <FileUpload
          label="Project Files"
          description="Drag and drop or click to select files."
          helperText="PDF, PNG, or JPG up to 10MB."
          accept=".pdf,.png,.jpg,.jpeg"
        />
      </div>
    )
  },
  {
    title: "Multiple Files",
    description: "Enable multi-select and customize the dropzone text.",
    code: `import { FileUpload } from "harmony-react-ui";

export default function MultiUpload() {
  return (
    <FileUpload
      label="Upload Assets"
      prompt="Drop assets here or browse"
      subText="You can upload multiple files at once."
      multiple
      accept=".png,.jpg,.jpeg,.svg"
      helperText="Max 12 files."
    />
  );
}`,
    children: (
      <div className="w-full max-w-xl">
        <FileUpload
          label="Upload Assets"
          prompt="Drop assets here or browse"
          subText="You can upload multiple files at once."
          multiple
          accept=".png,.jpg,.jpeg,.svg"
          helperText="Max 12 files."
        />
      </div>
    )
  },
  {
    title: "Validation States",
    description: "Show success or error messaging beneath the field.",
    code: `import { FileUpload } from "harmony-react-ui";

export default function ValidationUpload() {
  return (
    <div className="space-y-6">
      <FileUpload
        label="Resume"
        helperText="PDF only."
        accept=".pdf"
        success="File looks good!"
      />
      <FileUpload
        label="Supporting Docs"
        helperText="Upload at least one file."
        error="Please add a document to continue."
      />
    </div>
  );
}`,
    children: (
      <div className="space-y-6 w-full max-w-xl">
        <FileUpload
          label="Resume"
          helperText="PDF only."
          accept=".pdf"
          success="File looks good!"
        />
        <FileUpload
          label="Supporting Docs"
          helperText="Upload at least one file."
          error="Please add a document to continue."
        />
      </div>
    )
  }
];

export const fileUploadProps = [
  { prop: "label", type: "string", default: "undefined", description: "Label text displayed above the dropzone." },
  { prop: "description", type: "string", default: "undefined", description: "Optional description under the label." },
  { prop: "prompt", type: "string", default: "\"Drop files here or click to upload\"", description: "Primary dropzone message." },
  { prop: "subText", type: "string", default: "Depends on `multiple`", description: "Secondary message below the prompt." },
  { prop: "helperText", type: "string", default: "undefined", description: "Helper text displayed below the field." },
  { prop: "error", type: "string | boolean", default: "undefined", description: "Error message or boolean flag." },
  { prop: "success", type: "string | boolean", default: "undefined", description: "Success message or boolean flag." },
  { prop: "size", type: "'sm' | 'md' | 'lg'", default: "'md'", description: "Dropzone size and spacing." },
  { prop: "fullWidth", type: "boolean", default: "false", description: "Stretch to full container width." },
  { prop: "showFileList", type: "boolean", default: "true", description: "Show selected files list below the dropzone." },
  { prop: "onFilesChange", type: "(files: File[]) => void", default: "undefined", description: "Callback when files change." },
  { prop: "multiple", type: "boolean", default: "false", description: "Allow selecting multiple files." },
  { prop: "accept", type: "string", default: "undefined", description: "Accepted file types (same as input accept attribute)." },
  { prop: "disabled", type: "boolean", default: "false", description: "Disable the field." },
];
