import { PrismaClient } from "../generated/prisma/index.js";

const prisma = new PrismaClient();

export const createSession = async (req, res) => {
    try {
        const session = req.body;

        if (!session || !session.name) {
            return res.status(400).json({
                success: false,
                message: "Session 'name' is required"
            });
        }

        if (!session.startTime || !session.endTime) {
            return res.status(400).json({
                success: false,
                message: "Session 'startTime' and 'endTime' are required"
            });
        }

        // Normalize tags to an array
        let tags = session.tags ?? [];
        if (!Array.isArray(tags)) tags = [tags];

        const data = {
            name: session.name,
            tagline: session.tagline??"",
            category: session.category ?? "",
            description: session.description ?? "",
            image: session.image ?? "",
            speakerId: session.speakerId,
            startTime: new Date(session.startTime),
            endTime: new Date(session.endTime),
            registrationFee: session.registrationFee ?? 0,
            seats: session.seats ?? 0,
            platform: session.platform ?? "",
            meetingLink: session.meetingLink ?? null,
            isOpen: session.isOpen ?? true,
            slug: session.slug ?? `${session.name.toLowerCase().replace(/ /g, "-")}-${Date.now()}`,
            tags: tags,
            createdBy: session.createdBy ?? null,
            updatedBy: session.updatedBy ?? null
        };

        const created = await prisma.session.create({
            data,
            include: { speaker: true }
        });

        return res.status(201).json({
            success: true,
            message: "Session created successfully",
            data: created
        });

    } catch (error) {
        console.error("Error creating session:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Internal Server Error"
        });
    }
};


export const getSessions = async (req, res) => {
    try {
        const sessions = await prisma.session.findMany();  
        return res.status(200).json({
            success: true,
            message: "Sessions retrieved successfully",
            data: sessions
        });

        console.log(sessions);
    } catch (error) {
        console.error("Error retrieving sessions:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Internal Server Error"
        });
    }
};