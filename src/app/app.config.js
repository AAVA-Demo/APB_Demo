(function(){
'use strict';
angular.module('creditCardApp').config(['$httpProvider',function($httpProvider){
$httpProvider.interceptors.push('AuthInterceptor');
}]).run(['$rootScope','$location',function($rootScope,$location){
$rootScope.$on('$routeChangeError',function(event,current,previous,rejection){
if(rejection==='AUTH_REQUIRED'){
alert('Authentication required');
}
});
}]);
})();