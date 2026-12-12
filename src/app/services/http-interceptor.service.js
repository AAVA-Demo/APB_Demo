(function(){
'use strict';
angular.module('creditCardApp').factory('HttpInterceptorService',['$q','$injector',function($q,$injector){
return{request:function(config){var token=sessionStorage.getItem('authToken');if(token){config.headers.Authorization='Bearer '+token;}
return config;},responseError:function(rejection){
if(rejection.status===401){console.error('Unauthorized access');}
else if(rejection.status>=500){var toastr=$injector.get('$uibModal');console.error('Server error:',rejection.data);}
return $q.reject(rejection);}};
}]);
})();