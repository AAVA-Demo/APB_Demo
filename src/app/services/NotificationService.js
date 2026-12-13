(function(){
'use strict';
angular.module('creditCardApp').service('NotificationService',[function(){
this.showError=function(message){
console.error('Error:',message);
alert('Error: '+message);
};
this.showSuccess=function(message){
console.log('Success:',message);
};
}]);
})();