# 内容维护指南

你以后主要只需要编辑 `data/` 和 `i18n/` 目录，不需要修改网页代码。

## 1. 个人资料：data/profile.json

用于维护姓名、公开身份、职业定位、个人总结、所在城市、公开链接和首页量化指标。

## 2. 工作经历：data/experience.json

每家公司是一条记录：
- `company`：公司名称，分别填写 `zh` / `en`
- `position`：职位名称
- `period`：任职时间
- `location`：工作地点
- `highlights`：工作内容与成果列表
- `visible`：是否展示
- `order`：展示顺序

## 3. 项目经历：data/projects.json

每个项目一条记录：
- `category`、`title`、`period`、`summary`
- `contributions`：具体工作内容
- `status`：项目状态或结果说明
- `metrics`：可选量化指标
- `link`：可选项目链接
- `visible` / `order`：显示控制和排序

请区分已实现成果、设计目标和未完成事项。没有验证的数据不要写成已经达成的结果。

## 4. 教育背景：data/education.json

维护学校、学位、专业、时间、研究说明和奖项。

## 5. 技能：data/skills.json

按类别维护技能条目。技能水平应按真实熟练程度填写，不要把“接触过”写成“精通”。

## 6. 双语维护

所有简历内容中的可见文字都采用：

```json
{
  "zh": "中文",
  "en": "English"
}
```

更新中文时，请同步更新英文，避免两个语言版本内容不一致。

## 7. JSON 编辑注意事项

- 使用英文半角双引号。
- 每个字段之间用逗号分隔。
- 最后一项后面不要加逗号。
- 字符串中若包含双引号，需要写成 `\"`。
- 编辑后检查 JSON 格式，再 Commit changes。

## 8. 量化指标的中英文显示

首页 `profile.json` 和项目 `projects.json` 中的指标 `value` 也必须使用双语对象，不能只写一个字符串。例如：

```json
{
  "value": {
    "zh": "约 15 天",
    "en": "Approx. 15 days"
  },
  "label": {
    "zh": "相关交付节点提前",
    "en": "Relevant milestones completed early"
  }
}
```

这样切换到英文时，指标数字本身也会切换为英文表达。即使中英文数值写法相同，也建议保留 `zh` / `en` 两个字段。
