(function(){
'use strict';
angular.module('creditCardAnalyticsModule').factory('ChartFactory',[function(){
return{createCategoryChart:function(canvasId,data){
var ctx=document.getElementById(canvasId).getContext('2d');
var labels=data.map(function(d){return d.category;});
var values=data.map(function(d){return d.total;});
return new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:values,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:false,onClick:function(evt,item){if(item.length>0){var index=item[0]._index;console.log('Clicked:',labels[index]);}}}});},createTrendChart:function(canvasId,data){
var ctx=document.getElementById(canvasId).getContext('2d');
var labels=data.map(function(d){return d.month;});
var values=data.map(function(d){return d.total;});
return new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:values,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});}};
}]);
})();