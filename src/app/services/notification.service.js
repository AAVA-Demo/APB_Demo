(function(){
'use strict';
angular.module('creditCardApp').service('NotificationService',[function(){
this.showError=function(msg){
alert('Error: '+msg);
};
this.showSuccess=function(msg){
alert('Success: '+msg);
};
this.showInfo=function(msg){
alert('Info: '+msg);
};
}]);
})();