(function(){
'use strict';
angular.module('creditCardApp').service('NotificationService',[function(){
var self=this;
self.showError=function(message){
alert('Error: '+message);
console.error(message);
};
self.showSuccess=function(message){
alert('Success: '+message);
};
self.showInfo=function(message){
alert('Info: '+message);
};
}]);
})();