(function(){
'use strict';
class CardDataService{
constructor($q,CreditCardApiFactory,AuthService){
this.$q=$q;
this.CreditCardApiFactory=CreditCardApiFactory;
this.AuthService=AuthService;
this.cachedCards=null;
}
getAllCards(){
var self=this;
if(!self.AuthService.isAuthenticated()){
return self.$q.reject('User not authenticated');
}
var token=self.AuthService.getToken();
return self.CreditCardApiFactory.fetchAllCards(token).then(function(portfolio){
self.cachedCards=portfolio.cards||[];
return portfolio;
});
}
getCachedCards(){
return this.cachedCards||[];
}
}
CardDataService.$inject=['$q','CreditCardApiFactory','AuthService'];
angular.module('creditCardApp').service('CardDataService',CardDataService);
})();