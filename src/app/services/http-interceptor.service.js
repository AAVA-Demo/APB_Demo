(function(){
'use strict';
angular.module('creditCardApp').factory('HttpInterceptorService',['$q','NotificationService',function($q,NotificationService){
return{responseError:function(rejection){
if(rejection.status>=400){
NotificationService.showError('API Error: '+(rejection.data&&rejection.data.message||'Unknown error'));
}
return $q.reject(rejection);
}};
}]);
})();