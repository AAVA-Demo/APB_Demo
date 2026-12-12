(function(){
'use strict';
angular.module('creditCardApp').service('NotificationService',[function(){
this.showError=function(msg){alert('Error: '+msg);console.error(msg);};
this.showSuccess=function(msg){console.log('Success: '+msg);};
}]);
})();