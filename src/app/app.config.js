(function(){
'use strict';
angular.module('creditCardApp').constant('API_CONFIG',{baseUrl:'https://api.creditcard.demo/v1',timeout:5000}).config(['$httpProvider',function($httpProvider){$httpProvider.interceptors.push('ApiInterceptor');}]);
})();