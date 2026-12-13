(function(){
'use strict';
angular.module('creditCardApp').factory('ApiInterceptor',['$q','$injector',function($q,$injector){return{request:function(config){const token=localStorage.getItem('authToken');if(token){config.headers=config.headers||{};config.headers.Authorization='Bearer '+token;}return config;},responseError:function(rejection){if(rejection.status===401){const $location=$injector.get('$location');$location.path('/login');}else if(rejection.status>=500){console.error('Server error:',rejection);}return $q.reject(rejection);}};}]);
})();