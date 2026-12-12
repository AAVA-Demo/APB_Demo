(function(){
'use strict';
angular.module('creditCardApp').factory('UserProfileFactory',['$http','$q','AuthFactory',function($http,$q,AuthFactory){
return{
getUserProfile:function(userId){
var url='/api/users/'+userId+'/profile';
return $http.get(url,{headers:{Authorization:'Bearer '+AuthFactory.getToken()}}).then(function(res){
return res.data;
},function(err){
return $q.reject(err);
});
}
};
}]);
})();