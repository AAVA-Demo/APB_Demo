(function(){
'use strict';
angular.module('creditCardApp').config(['$httpProvider',function($httpProvider){
$httpProvider.interceptors.push('HttpInterceptor');
}]);
})();