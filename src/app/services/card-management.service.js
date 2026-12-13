(function(){
'use strict';
angular.module('creditCardApp').service('CardManagementService',['CreditCardDataService','UserProfileService','$q',function(CreditCardDataService,UserProfileService,$q){
var self=this;
var cachedCards=null;
self.loadUserCards=function(){
if(cachedCards){
return $q.resolve(cachedCards);
}
return UserProfileService.getUserProfile().then(function(profile){
return CreditCardDataService.getCardsByIds(profile.cardIds);
}).then(function(cards){
cachedCards=cards;
return cards;
});
};
self.clearCache=function(){
cachedCards=null;
};
}]);
})();