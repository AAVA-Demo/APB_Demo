(function(){
'use strict';
class AnalyticsSummary{
constructor(data){
this.monthlyTrends=data.monthlyTrends||[];
this.categoryBreakdown=data.categoryBreakdown||[];
this.period=data.period||'Last 12 months';
}
}
window.AnalyticsSummary=AnalyticsSummary;
})();