(function(){
'use strict';
angular.module('creditCardApp').factory('ErrorInterceptor',['$q',function($q){
return{responseError:function(rejection){
var msg='An error occurred';
if(rejection.status===404)msg='Resource not found';
else if(rejection.status===500)msg='Server error';
console.error(msg,rejection);
alert(msg);
return $q.reject(rejection);}};
}]);
})();