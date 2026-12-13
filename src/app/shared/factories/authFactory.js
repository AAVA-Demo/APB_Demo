(function(){
'use strict';
angular.module('creditCardApp').factory('authFactory',['$http','$window',AuthFactory]);
function AuthFactory($http,$window){
var factory={};
var token='mock_jwt_token_12345';
factory.isAuthenticated=function(){
return!!token;
};
factory.getToken=function(){
return token;
};
factory.login=function(credentials){
token='mock_jwt_token_12345';
return true;
};
factory.logout=function(){
token=null;
};
return factory;
}
})();