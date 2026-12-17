# `.metarang/tasks/MR-INFRA-05-MCP` — مستندات ماژول مهندسی متارنگ | MetaRang Module Documentation

<!-- METARANG-TASK:MR-INFRA-05-MCP:START -->
## 📦 مشخصات معماری و اجرایی تسک `MR-INFRA-05-MCP` | Task Module Specification

- **عنوان تسک / Title:** [MR-INFRA-05-MCP] تجهیز سرور MCP به ابزارهای تحلیل تسک، قراردادها و گراف کد برای اجرای خودکار توسط Gemini CLI | رزومه بین الملل متن باز
- **ایشوی مرجع در مرکز فرماندهی / Master Hub Issue:** [WORLD-OF-METARANG/task-hub#42](https://github.com/WORLD-OF-METARANG/task-hub/issues/42)
- **مخزن فعلی / Current Repository:** `WORLD-OF-METARANG/ai-mcp-server`
- **مخازن همکار در این تسک / Participating Repositories:** `ai-mcp-server`
- **مسیر ماژول / Target Directory:** `.metarang/tasks/MR-INFRA-05-MCP/`
- **علت معماری ایجاد این دایرکتوری / Architectural Rationale:**  
  ثبت شناسنامه معماری و مستندات اجرایی تسک در فضای استاندارد متارنگ بدون تداخل با درخت کدهای موجود مخزن.

### الزامات قطعی و معیارهای پذیرش (`Mandatory Spec`)
<!-- METARANG-HUB-META {"task_uid":"MR-INFRA-05-MCP","epic_uid":"EP-INFRA-00","target_repo":"ai-mcp-server","shared_repos":"WORLD-OF-METARANG/code-graph","fanout_mode":"SPLIT_PER_REPO","domain":"ai-mcp","tier":"L4-architect","base_score":1950,"template_version":"v2.3.0","sla_due":"","depends_on":"MR-INFRA-02-TOPO"} -->

| شناسه تسک | مخزن مقصد | سطح علمی | امتیاز پایه (`S_task`) | نسخه تمپلیت | مهلت SLA |
| :--- | :--- | :---: | :---: | :---: | :---: |
| `MR-INFRA-05-MCP` | `ai-mcp-server` | `L4-architect` | **1950** | `v2.3.0` | - |



### چک‌لیست مراحل اجرا و ارزیابی (`review:stage`)
- [ ] **Stage 1:** پیاده‌سازی اسکلت ماژول و اتصال به تایپ‌ها/قراردادهای استاندارد (`shared-contracts` / `shared-sdk`)
- [ ] **Stage 2:** تکمیل منطق اصلی، پوشش تست‌های خودکار و درخواست داوری میانی با برچسب `review:stage`
- [ ] **Stage 3:** پاس شدن ۱۰۰٪ گیت‌های امنیتی `ci-actions@v2` و تایید نهایی **Gemini 3.8 AI Spec Hard Gate**
<!-- METARANG-TASK:MR-INFRA-05-MCP:END -->
