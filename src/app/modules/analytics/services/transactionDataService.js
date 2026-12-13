(function(){
'use strict';
angular.module('creditCardAnalyticsModule').service('TransactionDataService',['$http','$q',function($http,$q){
this.getTransactions=function(dateRange){
var deferred=$q.defer();
var mockTransactions=[{transactionId:'T201',cardId:'CC001',amount:1200,category:'Food & Dining',date:new Date('2024-01-15'),description:'Restaurant',merchantName:'Olive Garden'},{transactionId:'T202',cardId:'CC002',amount:800,category:'Fuel',date:new Date('2024-01-10'),description:'Gas Station',merchantName:'Shell'},{transactionId:'T203',cardId:'CC003',amount:3000,category:'Shopping',date:new Date('2024-01-08'),description:'Electronics',merchantName:'Best Buy'},{transactionId:'T204',cardId:'CC001',amount:500,category:'Entertainment',date:new Date('2024-01-05'),description:'Movie',merchantName:'AMC'},{transactionId:'T205',cardId:'CC002',amount:1500,category:'Travel',date:new Date('2023-12-20'),description:'Flight',merchantName:'Delta'},{transactionId:'T206',cardId:'CC003',amount:600,category:'Utilities',date:new Date('2023-12-15'),description:'Electric Bill',merchantName:'Power Co'},{transactionId:'T207',cardId:'CC001',amount:900,category:'Healthcare',date:new Date('2023-12-10'),description:'Pharmacy',merchantName:'CVS'},{transactionId:'T208',cardId:'CC002',amount:1100,category:'Education',date:new Date('2023-11-25'),description:'Course',merchantName:'Udemy'},{transactionId:'T209',cardId:'CC003',amount:400,category:'Miscellaneous',date:new Date('2023-11-20'),description:'Misc',merchantName:'Various'},{transactionId:'T210',cardId:'CC001',amount:2000,category:'Food & Dining',date:new Date('2023-11-15'),description:'Catering',merchantName:'Party Plus'}];
deferred.resolve(mockTransactions);
return deferred.promise;
};
}]);
})();