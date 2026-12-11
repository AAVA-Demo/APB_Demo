(function(){
'use strict';
angular.module('creditCardApp').directive('categorySpendingChart',function(){
return{
restrict:'E',
scope:{data:'='},
template:'<div class="chart-wrapper"><h4>Category-Wise Spending</h4><canvas id="categoryChart" width="400" height="300"></canvas></div>',
link:function(scope,element,attrs){
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
var ctx=element.find('canvas')[0].getContext('2d');
var labels=newData.map(function(d){return d.category;});
var amounts=newData.map(function(d){return d.totalAmount;});
new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:amounts,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:false}});
}
});
}
};
});
})();