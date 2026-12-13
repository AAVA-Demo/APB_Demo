(function(){
'use strict';
angular.module('creditCardApp',['dashboard','cardManagement','analytics']);
angular.module('creditCardApp').constant('API_CONFIG',{baseUrl:'https://api.creditcard.demo/v1',timeout:30000});
})();