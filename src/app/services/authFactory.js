(function(){
'use strict';
angular.module('creditCardApp').factory('AuthFactory',['$http','$window',function($http,$window){
var token=null;
return{
getToken:function(){return token||$window.sessionStorage.getItem('authToken');},
setToken:function(t){token=t;$window.sessionStorage.setItem('authToken',t);},
isAuthenticated:function(){return!!this.getToken();}
};
}]);
})();