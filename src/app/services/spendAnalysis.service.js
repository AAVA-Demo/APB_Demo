(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('SpendAnalysisService', ['CreditCardAPIService', '$q', function(CreditCardAPIService, $q) {
      this.getCardSpendAnalysis = function(cardId) {
        return CreditCardAPIService.getCardSpendAnalysis(cardId);
      };
    }]);