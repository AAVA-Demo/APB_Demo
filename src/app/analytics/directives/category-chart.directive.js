(function(){
'use strict';
angular.module('creditCardApp.analytics').directive('categoryChart',[function(){
return{
restrict:'E',scope:{data:'='},template:'<div class="chart-container"><h4>Category-Wise Spending</h4><canvas id="categoryChart"></canvas></div>',link:function(scope,element){
var canvas=element.find('canvas')[0];
var chart=null;
scope.$watch('data',function(newData){
if(newData&&newData.length>0){
var labels=newData.map(function(d){return d.category;});
var values=newData.map(function(d){return d.amount;});
if(chart){
chart.destroy();
}
var ctx=canvas.getContext('2d');
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:values,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:false}});
}
},true);
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}]);
})();