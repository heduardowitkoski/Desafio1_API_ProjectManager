"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserSchema = exports.User = exports.CommunicationPreferences = exports.SocialLinks = void 0;
const mongoose_1 = require("@nestjs/mongoose");
let SocialLinks = class SocialLinks {
    twitter;
    instagram;
    linkedin;
};
exports.SocialLinks = SocialLinks;
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], SocialLinks.prototype, "twitter", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], SocialLinks.prototype, "instagram", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], SocialLinks.prototype, "linkedin", void 0);
exports.SocialLinks = SocialLinks = __decorate([
    (0, mongoose_1.Schema)({ _id: false })
], SocialLinks);
let CommunicationPreferences = class CommunicationPreferences {
    newTasks;
    newTeamMembers;
    weeklyReports;
};
exports.CommunicationPreferences = CommunicationPreferences;
__decorate([
    (0, mongoose_1.Prop)({ default: true }),
    __metadata("design:type", Boolean)
], CommunicationPreferences.prototype, "newTasks", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], CommunicationPreferences.prototype, "newTeamMembers", void 0);
__decorate([
    (0, mongoose_1.Prop)({ default: false }),
    __metadata("design:type", Boolean)
], CommunicationPreferences.prototype, "weeklyReports", void 0);
exports.CommunicationPreferences = CommunicationPreferences = __decorate([
    (0, mongoose_1.Schema)({ _id: false })
], CommunicationPreferences);
let User = class User {
    firstName;
    lastName;
    username;
    email;
    avatar;
    title;
    social;
    communication;
};
exports.User = User;
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], User.prototype, "firstName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, trim: true }),
    __metadata("design:type", String)
], User.prototype, "lastName", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true, trim: true }),
    __metadata("design:type", String)
], User.prototype, "username", void 0);
__decorate([
    (0, mongoose_1.Prop)({ required: true, unique: true, lowercase: true, trim: true }),
    __metadata("design:type", String)
], User.prototype, "email", void 0);
__decorate([
    (0, mongoose_1.Prop)(),
    __metadata("design:type", String)
], User.prototype, "avatar", void 0);
__decorate([
    (0, mongoose_1.Prop)({ trim: true }),
    __metadata("design:type", String)
], User.prototype, "title", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: SocialLinks }),
    __metadata("design:type", SocialLinks)
], User.prototype, "social", void 0);
__decorate([
    (0, mongoose_1.Prop)({ type: CommunicationPreferences }),
    __metadata("design:type", CommunicationPreferences)
], User.prototype, "communication", void 0);
exports.User = User = __decorate([
    (0, mongoose_1.Schema)({ timestamps: true })
], User);
exports.UserSchema = mongoose_1.SchemaFactory.createForClass(User);
//# sourceMappingURL=user.schema.js.map