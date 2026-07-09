import { prisma } from "../../../lib/prisma";

export default async function handler(req, res) {
  if (req.method === "GET") {
    return getNotices(req, res);
  }

  if (req.method === "POST") {
    return createNotice(req, res);
  }

  return res.status(405).json({
    success: false,
    message: "Method Not Allowed",
  });
}

async function getNotices(req, res) {
  try {
    const notices = await prisma.notice.findMany({
      orderBy: [
        {
          priority: "desc",
        },
        {
          createdAt: "desc",
        },
      ],
    });

    res.status(200).json({
      success: true,
      count: notices.length,
      data: notices,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

async function createNotice(req, res) {
  try {
    const {
      title,
      body,
      category,
      priority,
      publishDate,
      image,
    } = req.body;

    // Server-side date validation
    const date = new Date(publishDate);

    if (isNaN(date.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid publish date.",
      });
    }

    // Required field validation
    if (!title || !body || !category || !priority || !publishDate) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields.",
      });
    }

    const notice = await prisma.notice.create({
      data: {
        title,
        body,
        category,
        priority,
        publishDate: date,
        image,
      },
    });

    res.status(201).json({
      success: true,
      data: notice,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}