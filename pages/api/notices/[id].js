import { prisma } from "../../../lib/prisma";

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method === "GET") {
    return getNotice(id, res);
  }

  if (req.method === "PUT") {
    return updateNotice(id, req, res);
  }

  if (req.method === "DELETE") {
    return deleteNotice(id, res);
  }

  return res.status(405).json({
    success: false,
    message: "Method Not Allowed",
  });
}

async function getNotice(id, res) {
  try {
    const notice = await prisma.notice.findUnique({
      where: {
        id: Number(id),
      },
    });

    if (!notice) {
      return res.status(404).json({
        success: false,
        message: "Notice not found",
      });
    }

    res.status(200).json({
      success: true,
      data: notice,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

async function updateNotice(id, req, res) {
  try {
    const {
      title,
      body,
      category,
      priority,
      publishDate,
      image,
    } = req.body;

    const date = new Date(publishDate);

if (isNaN(date.getTime())) {
  return res.status(400).json({
    success: false,
    message: "Invalid publish date.",
  });
}

    const notice = await prisma.notice.update({
      where: {
        id: Number(id),
      },
      data: {
        title,
        body,
        category,
        priority,
        publishDate: new Date(publishDate),
        image,
      },
    });

    res.status(200).json({
      success: true,
      data: notice,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

async function deleteNotice(id, res) {
  try {
    await prisma.notice.delete({
      where: {
        id: Number(id),
      },
    });

    res.status(200).json({
      success: true,
      message: "Notice deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}