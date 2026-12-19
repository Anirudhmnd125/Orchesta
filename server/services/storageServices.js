import FileRecord from "../models/FileRecord.js";
import {
  sanitizeFileNameWithExtension,
  getMimeType,
} from "../data/assets.js";

// Read binary file content from MongoDB (data is excluded by default via select: false)
export async function readPrivateFile(fileRecord) {
  if (!fileRecord) {
    throw new Error("File record is required");
  }

  if (fileRecord.data && Buffer.isBuffer(fileRecord.data)) {
    return fileRecord.data;
  }

  const doc = await FileRecord.findById(fileRecord._id).select("+data");
  if (!doc?.data) {
    throw new Error("File content not found in database");
  }

  return doc.data;
}

// Delete a file record from MongoDB
export async function deletePrivateFile(fileRecord) {
  if (!fileRecord?._id) {
    return;
  }

  await FileRecord.deleteOne({ _id: fileRecord._id });
}

// Store an uploaded or bot-generated file buffer directly in MongoDB
export async function savePrivateFile({
  userId,
  taskId = null,
  botId = null,
  originalName,
  buffer,
  mimeType,
  format,
}) {
  if (!buffer || !Buffer.isBuffer(buffer)) {
    throw new Error("A valid file buffer is required");
  }

  const { safeName, format: resolvedFormat } = sanitizeFileNameWithExtension(
    originalName,
    format || "txt"
  );

  return FileRecord.create({
    userId,
    taskId,
    botId,
    originalName: safeName,
    mimeType: mimeType || getMimeType(resolvedFormat),
    format: resolvedFormat,
    size: buffer.length,
    data: buffer,
  });
}
