(function(){
'use strict';
angular.module('creditCardApp').factory('UserProfileFactory',['$http','$q','AuthFactory',function($http,$q,AuthFactory){
var mockProfile={
userId:'user123',
userName:'John Doe',
email:'john.doe@example.com',
cardIds:['card001','card002','card003']
};
return{
getUserProfile:function(userId){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(angular.copy(mockProfile));
},200);
return deferred.promise;
}
};
}]);
})();