// background.js
function decodeRawBody(rawParts) {
	try {
		const decoder = new TextDecoder("utf-8");
		return rawParts
			.map((part) => {
				if (part && part.bytes) {
					return decoder.decode(part.bytes);
				} else if (part && part.file) {
					return `[file:${part.file}]`;
				}
				return "";
			})
			.join("");
	} catch (e) {
		return `<could not decode raw body: ${e}>`;
	}
}

function serializeFormData(formData) {
	const parts = [];
	for (const key in formData) {
		if (Object.prototype.hasOwnProperty.call(formData, key)) {
			parts.push(`${key}=${formData[key].join(",")}`);
		}
	}
	return parts.join("&");
}
let shown = false;
browser.webRequest.onBeforeRequest.addListener(
	(details) => {
		try {
			if (details.method !== "POST" || shown) return;

			let bodyText = "";
			if (details.requestBody) {
				if (details.requestBody.formData) {
					bodyText = serializeFormData(details.requestBody.formData);
				} else if (details.requestBody.raw) {
					bodyText = decodeRawBody(details.requestBody.raw);
				}
			}
			let answers = {};
			const serialized = JSON.parse(bodyText.split("payload=").filter(Boolean)[0]);
			for (const page of serialized.pages) {
				//all pages answers
				answers[page.page_num] = [];
				for (const ques of page.questions) {
					answers[page.page_num].push(ques.constraints._any);
				}
			}
			let ans = [];
			let qnum = 1;
			Object.values(answers).forEach((question) => {
				question.forEach((answer) => {
					ans.push(`${qnum}: ${answer.join(", ")}`);
					qnum++;
				});
			});
			console.log(ans.join("\n"));
			shown = true;
		} catch (err) {
			console.error("[myacademicapproach-logger] Error reading request body", err);
		}
	},
	{ urls: ["https://myacademicapproach.com/student-portal/manual/update-student-record"] },
	["requestBody"]
);
