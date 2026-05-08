const Request = require('./models/Request')

async function addRequest(fullName, phone, problem) {
    return Request.create({ fullName, phone, problem })
}

async function getRequests({ page = 1, limit = 10, sort = 'createdAt', order = 'desc', search = '' }) {
    const query = {}

    if (search) {
        query.$or = [
            { fullName: { $regex: search, $options: 'i' } },
            { phone: { $regex: search, $options: 'i' } },
            { problem: { $regex: search, $options: 'i' } }
        ]
    }

    const total = await Request.countDocuments(query)
    const requests = await Request.find(query)
        .sort({ [sort]: order === 'asc' ? 1 : -1 })
        .skip((page - 1) * limit)
        .limit(limit)

    return {
        requests: requests.map(r => ({
            ...r.toObject(),
            formattedDate: r.createdAt.toLocaleString('ru-RU')
        })),
        total,
        page,
        totalPages: Math.ceil(total / limit)
    }
}

module.exports = { addRequest, getRequests }
