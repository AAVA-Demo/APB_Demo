(function(){
'use strict';
angular.module('creditCardApp').service('VisualizationService',[function(){
var categoryColors={'Food & Dining':'#FF6384','Fuel':'#36A2EB','Shopping':'#FFCE56','Travel':'#4BC0C0','Entertainment':'#9966FF','Utilities':'#FF9F40','Healthcare':'#FF6384','Education':'#C9CBCF','Miscellaneous':'#4BC0C0'};
this.prepareChartData=function(analyticsData){return{categoryData:this.prepareCategoryData(analyticsData.categorySpending),trendData:this.prepareTrendData(analyticsData.monthlyTrends)};};
this.prepareCategoryData=function(categorySpending){var labels=[];var data=[];var colors=[];categorySpending.forEach(function(cat){labels.push(cat.category);data.push(cat.totalAmount);colors.push(categoryColors[cat.category]||'#999');});return{labels:labels,data:data,colors:colors};};
this.prepareTrendData=function(monthlyTrends){var labels=[];var data=[];monthlyTrends.forEach(function(trend){labels.push(trend.month);data.push(trend.totalSpend);});return{labels:labels,data:data};};
this.prepareMonthlyTrendConfig=function(trends){return this.prepareTrendData(trends);};
this.prepareCategoryConfig=function(categories){return this.prepareCategoryData(categories);};
this.prepareMonthlyTrendChart=function(trends){return this.prepareTrendData(trends);};
this.prepareCategoryChart=function(categories){return this.prepareCategoryData(categories);};
}]);
})();