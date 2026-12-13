(function(){
'use strict';
angular.module('creditCardApp').service('NotificationService',[function(){
var service={error:error,success:success,info:info};
return service;
function error(message){
alert('ERROR: '+message);
}
function success(message){
alert('SUCCESS: '+message);
}
function info(message){
alert('INFO: '+message);
}
}]);
})();