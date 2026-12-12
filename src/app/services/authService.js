(function(){
'use strict';
angular.module('creditCardApp')
.factory('authService',['$http','$q','$window',function($http,$q,$window){
return{
getUserId:function(){
const token=$window.localStorage.getItem('authToken');
if(!token)return null;
try{
const payload=JSON.parse(atob(token.split('.')[1]));
return payload.userId||'user123';
}catch(e){
return'user123';
}
},
validateCardOwnership:function(cardId){
const userId=this.getUserId();
return $http.get('/api/auth/validate-card',{params:{userId:userId,cardId:cardId}})
.then(function(response){
return response.data.isValid;
})
.catch(function(){
return false;
});
}
};
}]);
})();