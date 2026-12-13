(function(){
'use strict';
angular.module('creditCardApp').service('NotificationService',['$timeout',function($timeout){
const notifications=[];
this.show=function(message,type){
const notification={message:message,type:type||'info',id:Date.now()};
notifications.push(notification);
$timeout(function(){
const index=notifications.indexOf(notification);
if(index>-1)notifications.splice(index,1);
},5000);
};
this.success=function(message){
this.show(message,'success');
};
this.error=function(message){
this.show(message,'error');
};
this.warning=function(message){
this.show(message,'warning');
};
this.info=function(message){
this.show(message,'info');
};
this.getNotifications=function(){
return notifications;
};
}]);
})();