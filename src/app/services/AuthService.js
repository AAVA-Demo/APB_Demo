(function(){
'use strict';
angular.module('creditCardApp').factory('AuthService',['$http','$q',function($http,$q){
const API_BASE='https://api.creditcard.demo';
return{
verifyUser:function(){
const deferred=$q.defer();
$http.get(API_BASE+'/auth/verify',{headers:{'Authorization':'Bearer '+localStorage.getItem('token')}})
.then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
},
getCurrentUser:function(){
return{userId:'user123',userName:'John Doe'};
}
};
}]);
})();