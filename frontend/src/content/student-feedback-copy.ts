const en = {
  title: 'Feedback', report: 'Report a problem', my: 'My feedback', admin: 'Student feedback',
  questionReport: 'Report a question problem', explanationReport: 'Report an explanation problem',
  stayQuestion: 'Continue answering this question. Track the response later in My feedback.', stayExplanation: 'Continue reading this explanation. Track the response later in My feedback.',
  intro: 'Tell us about a question, translation, diagram or a problem using CSCAPilot.',
  category: 'Problem type', description: 'Describe the problem', placeholder: 'What happened, and what did you expect? (5–2000 characters)',
  privacy: 'Do not include passwords, payment details or contact information. Only the related content and language are attached; feedback does not change your answer or score.',
  linked: 'This feedback is linked to the question or report you are viewing.', general: 'General product feedback',
  submit: 'Submit feedback', sending: 'Submitting…', sent: 'Feedback submitted', view: 'View my feedback', close: 'Close',
  failed: 'Feedback was not confirmed. Your description is kept here; retry to confirm submission.',
  invalid: 'Choose a problem type and enter 5–2000 characters.', expired: 'The content reference is no longer valid. Your text is kept; reopen the content and try again.',
  limited: 'Too many submissions. You can still view your feedback; please try again later.',
  login: 'Log in to send and track feedback', loading: 'Loading feedback…', loadFailed: 'Could not load feedback. Retry without losing your current list.',
  empty: 'No feedback yet.', refresh: 'Refresh', more: 'Load more', retry: 'Retry', all: 'All statuses', detail: 'Details',
  response: 'Response visible to the student', version: 'Question version', round: 'Round', language: 'Question language',
  status: 'Status', save: 'Save status and response', saving: 'Saving…', updated: 'Status saved',
  conflict: 'Another administrator updated this feedback. Refresh its details before saving; your response is kept.',
  saveFailed: 'Could not save. Your response is kept; refresh the details and retry.', duplicate: 'Original feedback ID',
  duplicateHint: 'For duplicate reports, use the original ID for the same content and version. Students do not see other students’ feedback.',
  student: 'Student account', back: 'Back to Agent', backAdmin: 'Back to administration', selected: 'Selected feedback',
  categories: { question: 'Question wording', answer: 'Answer or explanation', translation: 'Translation', figure: 'Diagram', operation: 'Usage problem', other: 'Other' },
  statuses: { submitted: 'Submitted', in_progress: 'In progress', resolved: 'Resolved', cannot_reproduce: 'Unable to reproduce', duplicate: 'Duplicate' }
};
const zh: typeof en = {
  ...en, title: '问题反馈', report: '反馈问题', my: '我的反馈', admin: '学生反馈',
  questionReport: '题目有误？反馈', explanationReport: '解析有误？反馈', stayQuestion: '可继续作答，处理结果可稍后在“我的反馈”查看。', stayExplanation: '可继续看解析，处理结果可稍后在“我的反馈”查看。',
  intro: '反馈题目、译文、图示或 CSCAPilot 使用中遇到的问题。', category: '问题类别', description: '问题描述', placeholder: '遇到了什么问题？你期待的结果是什么？（5–2000 字）',
  privacy: '请勿填写密码、支付信息或联系方式。仅关联相关内容与语言，提交反馈不会修改作答或成绩。', linked: '将关联当前查看的题目或报告。', general: '一般使用反馈',
  submit: '提交反馈', sending: '正在提交…', sent: '反馈已提交', view: '查看我的反馈', close: '关闭',
  failed: '尚未确认提交成功。描述已保留，请重试确认。', invalid: '请选择问题类别，并填写 5–2000 字描述。', expired: '内容关联已失效。描述已保留，请重新打开内容后再试。', limited: '反馈提交较频繁，请稍后再试；仍可查看已提交的反馈。',
  login: '登录后提交和查看反馈', loading: '正在读取反馈…', loadFailed: '读取反馈失败，重试不会清空当前列表。', empty: '暂时没有反馈。', refresh: '刷新', more: '加载更多', retry: '重试', all: '全部状态', detail: '查看详情',
  response: '学生可见的处理答复', version: '题目版本', round: '轮次', language: '题目语言', status: '处理状态', save: '保存状态与答复', saving: '正在保存…', updated: '处理状态已保存',
  conflict: '其他管理员已更新此反馈。请刷新详情后保存，答复已保留。', saveFailed: '保存失败。答复已保留，请刷新详情后重试。', duplicate: '原始反馈 ID', duplicateHint: '重复反馈只能关联同一内容和版本的原始 ID；学生不会看到其他人的反馈。', student: '学生账号', back: '返回 Agent', backAdmin: '返回管理后台', selected: '反馈详情',
  categories: { question: '题意问题', answer: '答案或解析', translation: '译文问题', figure: '图示问题', operation: '操作异常', other: '其他' },
  statuses: { submitted: '已提交', in_progress: '处理中', resolved: '已解决', cannot_reproduce: '无法复现', duplicate: '重复反馈' }
};
const vi: typeof en = {
  ...en, title: 'Phản hồi', report: 'Báo lỗi', my: 'Phản hồi của tôi', admin: 'Phản hồi học viên',
  questionReport: 'Báo lỗi câu hỏi', explanationReport: 'Báo lỗi lời giải', stayQuestion: 'Tiếp tục làm câu hỏi này. Xem trả lời sau trong Phản hồi của tôi.', stayExplanation: 'Tiếp tục đọc lời giải này. Xem trả lời sau trong Phản hồi của tôi.',
  intro: 'Báo lỗi câu hỏi, bản dịch, hình vẽ hoặc vấn đề khi dùng CSCAPilot.', category: 'Loại vấn đề', description: 'Mô tả vấn đề', placeholder: 'Điều gì đã xảy ra, và bạn mong đợi kết quả gì? (5–2000 ký tự)',
  privacy: 'Không nhập mật khẩu, thông tin thanh toán hoặc liên hệ. Chỉ đính kèm nội dung và ngôn ngữ liên quan; phản hồi không thay đổi đáp án hay điểm.', linked: 'Phản hồi gắn với câu hỏi hoặc báo cáo đang xem.', general: 'Phản hồi chung',
  submit: 'Gửi phản hồi', sending: 'Đang gửi…', sent: 'Đã gửi phản hồi', view: 'Xem phản hồi của tôi', close: 'Đóng', failed: 'Chưa xác nhận gửi thành công. Nội dung được giữ lại; hãy thử lại.', invalid: 'Chọn loại vấn đề và nhập 5–2000 ký tự.', expired: 'Tham chiếu nội dung không còn hợp lệ. Nội dung được giữ lại; mở lại câu hỏi và thử lại.', limited: 'Bạn gửi quá nhiều phản hồi. Hãy thử lại sau; vẫn có thể xem phản hồi đã gửi.',
  login: 'Đăng nhập để gửi và theo dõi phản hồi', loading: 'Đang tải phản hồi…', loadFailed: 'Không tải được phản hồi. Thử lại mà không mất danh sách hiện tại.', empty: 'Chưa có phản hồi.', refresh: 'Tải lại', more: 'Tải thêm', retry: 'Thử lại', all: 'Mọi trạng thái', detail: 'Chi tiết', response: 'Trả lời hiển thị cho học viên', version: 'Phiên bản câu hỏi', round: 'Vòng', language: 'Ngôn ngữ câu hỏi', status: 'Trạng thái', save: 'Lưu trạng thái và trả lời', saving: 'Đang lưu…', updated: 'Đã lưu trạng thái', conflict: 'Quản trị viên khác đã cập nhật. Hãy tải lại chi tiết trước khi lưu; câu trả lời được giữ lại.', saveFailed: 'Không lưu được. Câu trả lời được giữ lại; tải lại chi tiết và thử lại.', duplicate: 'ID phản hồi gốc', duplicateHint: 'Chỉ gắn phản hồi trùng với cùng nội dung và phiên bản. Học viên không thấy phản hồi của người khác.', student: 'Tài khoản học viên', back: 'Về Agent', backAdmin: 'Về quản trị', selected: 'Chi tiết phản hồi',
  categories: { question: 'Nội dung câu hỏi', answer: 'Đáp án hoặc lời giải', translation: 'Bản dịch', figure: 'Hình vẽ', operation: 'Vấn đề sử dụng', other: 'Khác' },
  statuses: { submitted: 'Đã gửi', in_progress: 'Đang xử lý', resolved: 'Đã giải quyết', cannot_reproduce: 'Không tái hiện được', duplicate: 'Trùng lặp' }
};
export function studentFeedbackCopy(locale: string) { return locale === 'zh-CN' ? zh : locale === 'vi' ? vi : en; }
